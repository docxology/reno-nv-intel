# Reno consumer interfaces

The [command index](index.md) is maintained against the package scripts and
locked shared dependency. Reno owns its deployment configuration, command aliases, and retained City Title
18 inputs. The [pinned region-intel reference](https://github.com/docxology/region-intel/blob/c4074cc7041ee975f434342229c49609a694e6b3/docs/api-reference.md)
documents the TypeScript exports and shared service contracts.

| Interface | Reno contract |
| --- | --- |
| Commands | [`package.json`](../../package.json) declares the Bun commands. The [importer](../../scripts/region.ts) passes the Reno checkout root to `runRegionalCli({ root, args })` and strips standalone `--` tokens before forwarding the arguments. |
| Deployment input | [`region.json`](../../region.json) selects the Reno [civic profile](../../configs/reno-civic.json), [regional policy](../../configs/reno-region.json), monitored sources, output directory, and public seed under `region-deployment/v1`. The [lockfile](../../bun.lock) binds the shared runtime. |
| Retained documents | The [document catalog](../../documents.json) identifies the accepted edition. The [public input record](../../pages-data/documents/input.json) binds the retained PDF. `documents:check` validates those bytes and replays the extractor, reporting physical pages and extracted lines. The [consumer test](../../tests/consumer.test.ts) checks the admitted deployment and document-unit contract. |
| Local dashboard | `bun run gui` builds, validates, and serves the local `.pages/` document edition through the [document deployment branch](https://github.com/docxology/region-intel/blob/c4074cc7041ee975f434342229c49609a694e6b3/src/regional_cli.ts#L228-L238). The [shared HTTP reference](https://github.com/docxology/region-intel/blob/c4074cc7041ee975f434342229c49609a694e6b3/docs/generated/http.md) documents the shared API handler used in other deployment modes. |
| Static publication | In a clean checkout, the accepted documents and [retained observation input](../../pages-data/regional-observations.json) supply the local `pages:export` build. `pages:validate -- .pages` checks the local result. The [Pages workflow](../../.github/workflows/pages.yml) records hosted build and deployment separately. |
| Manuscript | The [manuscript guide](../manuscript/README.md) describes the ordinary retained-input reader. The [operating guide](../reproducibility.md#manuscript-outputs) records the native archive's separate toolchain and packet. |

Use the [local verification commands](../reproducibility.md#local-checks) to
check the installed package and exact public source replay. The
[source policy](../sources.md) records which provider coverage applies to Reno.
