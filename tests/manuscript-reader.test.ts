import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const source = "docs/manuscript";
const version = JSON.parse(readFileSync("package.json", "utf8")).version;
const archive = `review/${version}-draft`;
const read = (path: string) => readFileSync(path, "utf8");
const sha256 = (text: string) => createHash("sha256").update(text).digest("hex");

test("reader includes each numbered section once, in order, with the retained evidence", () => {
  const receipt = JSON.parse(read(join(archive, "review-receipt.json")));
  const archived = (name: string) => {
    const text = read(join(archive, name));
    expect(sha256(text)).toBe(receipt.files[name]);
    return text;
  };
  const evidence = JSON.parse(archived("evidence.json"));
  expect(evidence.inputFingerprint).toBe(receipt.inputFingerprint);
  expect(evidence.profileId).toBe("reno-nv");
  expect(receipt.version).toBe(version);
  expect(receipt.rendered).toBe(true);
  expect(evidence.variables.EVIDENCE_FINGERPRINT).toBe(receipt.inputFingerprint);
  for (const path of Object.keys(evidence.files)) {
    expect(createHash("sha256").update(readFileSync(path)).digest("hex")).toBe(evidence.files[path].sha256);
  }

  const config = Bun.YAML.parse(read(join(source, "config.yaml"))) as { files: string[] };
  const numbered = readdirSync(source).filter(name => /^\d{2}_.*\.md$/.test(name)).sort();
  expect(numbered).toHaveLength(10);
  const expected = numbered.map(name => {
    const path = `${source}/${name}`;
    const original = read(path);
    expect(sha256(original)).toBe(evidence.files[path].sha256);
    const expanded = original.replace(/\{\{([A-Z][A-Z0-9_]*)\}\}/g, (_, key: string) => {
      const value = evidence.variables[key];
      expect(typeof value).toBe("string");
      return value;
    });
    expect(expanded).toBe(archived(name));

    // Only the figure base changes between the staged packet and this directory.
    const portable = expanded.replaceAll("](../output/figures/", "](figures/");
    const entry = portable === original ? name : `reader-${name}`;
    const body = read(join(source, entry));
    expect(body).toBe(portable);
    expect(body.trim()).not.toBe("");
    expect(body).not.toMatch(/\{\{[^{}]+\}\}|<<[A-Z][A-Z0-9_]*>>/);
    for (const match of body.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
      const image = match[1]!;
      expect(image).toMatch(/^figures\/[a-z-]+\.png$/);
      const bytes = readFileSync(join(source, image));
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(receipt.files[image]);
    }
    return entry;
  });
  expect(config.files).toEqual(expected);
});

test("the original review packet stays intact and both editions share the linked images", () => {
  const historical = "review/0.1.0-draft";
  const original = read(join(historical, "review-receipt.json"));
  expect(sha256(original)).toBe("d7f273827ebbdf811975a78d96153c7676340b844d96f65f047ac4a63b6e586c");
  const old = JSON.parse(original);
  const current = JSON.parse(read(join(archive, "review-receipt.json")));
  expect(old.version).toBe("0.1.0");
  expect(current.inputFingerprint).not.toBe(old.inputFingerprint);
  const hash = (path: string) => createHash("sha256").update(readFileSync(path)).digest("hex");
  for (const file of Object.keys(old.files)) {
    expect(hash(join(historical, file))).toBe(old.files[file]);
  }
  for (const name of ["architecture", "corpus-profile", "evidence-boundaries"]) {
    const file = `figures/${name}.png`;
    expect(current.files[file]).toBe(old.files[file]);
    for (const dir of [archive, "docs/output", "review/output"]) {
      expect(hash(join(dir, file))).toBe(old.files[file]);
    }
  }
});
