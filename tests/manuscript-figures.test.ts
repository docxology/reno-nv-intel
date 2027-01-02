import { test, expect } from "bun:test";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const FIGURES = join(ROOT, "docs/manuscript/figures");
const REVIEW = join(ROOT, "review/0.1.0-draft/figures");
const MANIFEST = join(FIGURES, "figure_manifest.json");

test("manuscript figures mirror the retained review packet with matching hashes", () => {
  expect(existsSync(FIGURES)).toBe(true);
  const manifest = JSON.parse(readFileSync(MANIFEST, "utf8")) as {
    schema: string;
    source: string;
    files: Record<string, { sha256: string; bytes: number }>;
  };
  expect(manifest.schema).toBe("docxology-manuscript-figures/1");
  expect(manifest.source).toBe("review/0.1.0-draft/figures");
  const names = Object.keys(manifest.files).sort();
  expect(names.length).toBeGreaterThan(0);
  for (const name of names) {
    const copied = readFileSync(join(FIGURES, name));
    const original = readFileSync(join(REVIEW, name));
    const digest = createHash("sha256").update(copied).digest("hex");
    expect(digest).toBe(manifest.files[name]!.sha256);
    expect(copied.length).toBe(manifest.files[name]!.bytes);
    expect(copied.equals(original)).toBe(true);
    const fileNames = readdirSync(FIGURES);
    expect(fileNames).toContain(name);
    if (name.endsWith(".png")) {
      expect(copied.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))).toBe(true);
    }
    if (name.endsWith(".pdf")) {
      expect(copied.subarray(0, 5).toString("ascii")).toBe("%PDF-");
    }
  }
});
