import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export interface RuntimeManifest {
  readonly engines?: { readonly bun?: string };
  readonly packageManager?: string;
}

export function requiredBunVersion(manifest: RuntimeManifest): string | null {
  const declared = manifest.engines?.bun ?? manifest.packageManager?.replace(/^bun@/, "");
  return declared ? declared : null;
}

export function runtimeMismatch(actual: string, required: string | null): string | null {
  if (!required) return "package.json does not declare engines.bun or packageManager bun@<version>";
  if (actual !== required) {
    return `This repository requires Bun ${required}, but Bun ${actual} is running. Install Bun ${required} before running repository commands.`;
  }
  return null;
}

export function assertBunRuntime(): void {
  const manifest = JSON.parse(readFileSync(fileURLToPath(new URL("../package.json", import.meta.url)), "utf8")) as RuntimeManifest;
  const problem = runtimeMismatch(Bun.version, requiredBunVersion(manifest));
  if (problem) {
    console.error(problem);
    process.exit(1);
  }
}

if (import.meta.main) {
  assertBunRuntime();
  console.log(`Bun ${Bun.version} matches the repository runtime contract.`);
}
