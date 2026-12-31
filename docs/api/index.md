# Reno command and configuration index

Use Bun 1.4.2 and the frozen dependencies from [the local setup](../reproducibility.md#local-checks).
The [package scripts](../../package.json) call the [Reno importer](../../scripts/region.ts).
It checks the Bun version, supplies the checkout root and forwards arguments
to `runRegionalCli({ root, args })` after removing standalone `--` separators.
See the [interface guide](README.md) for the pinned shared API and service links.

## Inspect and replay the retained edition

```sh
bun run status
bun run documents:check
bun run pages:export
bun run pages:validate -- .pages
```

| Command | Inputs and result |
| --- | --- |
| `bun run status` | Read [region.json](../../region.json) and show the civic profile, policy and enabled monitors. The deployment also selects the output and public seed directories. |
| `bun run documents:check` | Match [documents.json](../../documents.json) to the configured source and [public input record](../../pages-data/documents/input.json). Verify retained bytes and replay extraction with Poppler 26.10.0. The result reports an edition ID, physical PDF pages and nonempty extracted lines. |
| `bun run manuscript:check` | Check the native manuscript with its retained evidence. The [reader guide](../manuscript/README.md) describes the separate offline section list and native review packet. |
| `bun run publication:check` | Compare local public inputs and the packet with HEAD. Use `bun run publication:check -- --staged` to check the index. |
| `bun run pages:export` | Build the static site in `.pages/` from the retained documents and [observations](../../pages-data/regional-observations.json). |
| `bun run pages:validate -- .pages` | Check that local export. The [Pages workflow](../../.github/workflows/pages.yml) handles deployment separately. |
| `bun run gui` | Export, validate and serve the local document site. |

## Evidence boundaries

The Title 18 PDF was captured at `2026-11-01T23:40:30.028Z`. Its SHA-256 is
`3d5ec8ecd34bfcfac1d2ddc0dedf14870113925091900796bf918643410ad8ea`.
The [publisher preflight](../source-validation.md) records a stream warning.
Extraction replay leaves that warning and the original clock intact. Page
and line counts cannot establish the number of legal articles or sections.

Use the [source policy](../sources.md) before running `bun run documents:acquire`
or `bun run sources:check`. Those commands make new observations. The retained
failed fetch and the separately admitted capture have distinct provenance.
