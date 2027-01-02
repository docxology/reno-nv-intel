import { test, expect } from "bun:test";
import { readFile } from "node:fs/promises";
import { requiredBunVersion, runtimeMismatch } from "../scripts/runtime-check";
import { validateCivicProfile } from "region-intel/civic_profile";
import { validateRegionConfig } from "region-intel/region_config";
import { loadDeployment } from "region-intel/deployment";
import { documentConfiguration } from "region-intel/regional_documents";
import { validateManuscript } from "region-intel/manuscript_document";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

test("runtime contract accepts matching Bun and explains missing or mismatched declarations", () => {
  expect(requiredBunVersion({ engines: { bun: "1.4.2" }, packageManager: "bun@1.4.2" })).toBe("1.4.2");
  expect(requiredBunVersion({ packageManager: "bun@1.4.2" })).toBe("1.4.2");
  expect(requiredBunVersion({})).toBeNull();
  expect(runtimeMismatch("1.4.2", "1.4.2")).toBeNull();
  expect(runtimeMismatch("1.5.0", "1.4.2")).toContain("requires Bun 1.4.2");
  expect(runtimeMismatch("1.5.0", null)).toContain("does not declare");
});

test("release metadata, package metadata, and license agree", async () => {
  const citation = await readFile("CITATION.cff", "utf8");
  const pkg = JSON.parse(await readFile("package.json", "utf8"));
  const license = await readFile("LICENSE", "utf8");
  const cff = Bun.YAML.parse(citation) as Record<string, unknown>;
  const meta = JSON.parse(await readFile("codemeta.json", "utf8"));
  const python = Bun.TOML.parse(await readFile("pyproject.toml", "utf8")) as { project: { version: string } };
  const yaml = Bun.YAML.parse(await readFile("docs/manuscript/config.yaml", "utf8")) as {
    paper: { version: string };
    publication: Record<string, string>;
  };
  const native = JSON.parse(await readFile("docs/manuscript/config.json", "utf8"));
  const changelog = await readFile("CHANGELOG.md", "utf8");
  expect(pkg.version).toMatch(/^\d{4}\.\d{2}\.\d{2}$/);
  const date = pkg.version.replaceAll(".", "-");
  expect(new Date(date).toISOString().slice(0, 10)).toBe(date);
  const headings = changelog.split("\n").filter(line => /^## \[\d/.test(line));
  expect(headings[0]).toBe(`## [${pkg.version}] (planned)`);
  for (const v of [cff.version, meta.version, python.project.version, yaml.paper.version]) {
    expect(v).toBe(pkg.version);
  }
  expect(cff["date-released"]).toBeUndefined();
  expect(yaml.publication).toMatchObject({
    release_status: "unreleased", intended_version: pkg.version, last_published_version: "0.1.0",
  });
  expect(cff.license).toBe(pkg.license);
  expect(meta.license).toBe("https://spdx.org/licenses/" + pkg.license);
  expect(changelog).toContain("## [0.1.0] - 2026-12-26");
  expect(native).toMatchObject({ version: pkg.version, status: "review-draft" });
  expect(pkg.license).toBe("CC-BY-SA-4.0");
  expect(pkg.repository).toEqual({ type: "git", url: "https://github.com/docxology/reno-nv-intel.git" });
  expect(pkg.homepage).toBe("https://docxology.github.io/reno-nv-intel/");
  expect(license).toContain("Creative Commons Attribution-ShareAlike 4.0");
  expect(await readFile("TODO.md", "utf8")).toContain("docs/TODO.md");
});

test("archived review draft has an explicit link-check exclusion manifest and guide", async () => {
  const manifest = JSON.parse(await readFile("review/link-check-exclusions.json", "utf8"));
  expect(manifest.schemaVersion).toBe("repo-link-check-exclusions/v1");
  expect(manifest.excluded[0].path).toBe("review/0.1.0-draft/**/*.md");
  expect(manifest.excluded[0].buildPrerequisite).toContain("manuscript:bundle");
  expect(await readFile("review/README.md", "utf8")).toContain("0.1.0-draft/");
  expect(await readFile("docs/README.md", "utf8")).toContain("link-check-exclusions.json");
});

test("Reno civic profile and region alert configuration validate with rejection paths", async () => {
  const profile = validateCivicProfile(JSON.parse(await readFile("configs/reno-civic.json", "utf8")));
  expect(profile.id).toBe("reno-nv");
  expect(profile.state).toBe("Nevada");
  const policy = validateRegionConfig(JSON.parse(await readFile("configs/reno-region.json", "utf8")));
  expect(policy.profileId).toBe("reno-nv");
  expect(policy.alerts.weather.nwsZone).toBe("NVZ003");
  expect(() => validateRegionConfig({})).toThrow();
  expect(() => validateRegionConfig({ schemaVersion: "region-config/v1", id: "reno-nv", profileId: "reno-nv", alerts: "invalid" })).toThrow();
});

test("documented source catalog and retained PDF document match deployment", async () => {
  const d = loadDeployment(process.cwd());
  expect(d.profile.code).toBeNull();
  expect(d.config.enabledMonitors).toEqual(["earthquake", "weather", "airquality", "drought", "smoke"]);
  expect(d.config.sources.every((source) => source.url.startsWith("https://"))).toBe(true);
  const configured = await documentConfiguration(d);
  expect(configured).not.toBeNull();
  expect(configured![0]).toMatchObject({ id: "reno-title18", sourceId: "reno-title18" });
});

test("invalid document identity differs from configured source and fails closed", async () => {
  const root = await mkdtemp(join(tmpdir(), "reno-contract-"));
  try {
    await mkdir(join(root, "configs"), { recursive: true });
    await writeFile(join(root, "configs/reno-civic.json"), await readFile("configs/reno-civic.json"));
    await writeFile(join(root, "configs/reno-region.json"), await readFile("configs/reno-region.json"));
    await writeFile(join(root, "region.json"), await readFile("region.json"));
    await writeFile(join(root, "documents.json"), JSON.stringify({ schemaVersion: "regional-documents/v1", documents: [{ id: "reno-title18", sourceId: "missing-source", title: "Reno", url: "https://example.org/doc.pdf", statedEdition: "2026", rights: "official" }] }));
    const d = loadDeployment(root);
    await expect(documentConfiguration(d)).rejects.toThrow("Document identity must match a configured public source");
    const invalidSource = JSON.parse(await readFile("region.json", "utf8"));
    invalidSource.sources[0].url = "http://insecure.example/doc.pdf";
    await writeFile(join(root, "region-invalid.json"), JSON.stringify(invalidSource));
    expect(() => loadDeployment(root, "region-invalid.json")).toThrow("Sources require public HTTPS URLs");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("manuscript validation passes on the real source and reports missing roots", async () => {
  const tokens = new Set<string>();
  const { readdir } = await import("node:fs/promises");
  for (const name of await readdir("docs/manuscript")) {
    if (!/^\d{2}_.*\.md$/.test(name)) continue;
    const body = await readFile(join("docs/manuscript", name), "utf8");
    for (const match of body.matchAll(/\{\{([A-Z][A-Z0-9_]*)\}\}/g)) tokens.add(match[1]);
  }
  expect(await validateManuscript({ root: process.cwd(), variableNames: tokens })).toEqual([]);
  const emptyRoot = await mkdtemp(join(tmpdir(), "reno-manuscript-missing-"));
  try {
    const errors = await validateManuscript({ root: emptyRoot, variableNames: tokens });
    expect(errors).toEqual(["docs/manuscript/ is missing"]);
  } finally {
    await rm(emptyRoot, { recursive: true, force: true });
  }
});
