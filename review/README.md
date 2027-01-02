# Retained review packets

[2026.12.31-draft/](2026.12.31-draft/) contains the current native draft
and [its receipt](2026.12.31-draft/review-receipt.json). The
[version guide](../docs/guides/versioning-and-releases.md) describes how to
replay each edition with its own inputs.

`0.1.0-draft/` is an immutable rendered review packet produced by the pinned
Template pipeline. Its Markdown sections are generated artifacts whose image
links use the renderer's `../output/figures/` layout while the rendered figures
are stored beside the packet under `0.1.0-draft/figures/`. The packet is bound by
`review-receipt.json` and `validateRegionalRender`; do not hand-edit it.

Source-only Markdown link checks must exclude the archived packet via
[`link-check-exclusions.json`](link-check-exclusions.json). Both editions use identical analytical
PNGs. Copies under `review/output/figures/` and `docs/output/figures/` make
the Markdown links work before staging. The reader tests check every copy
against both receipts. Run `bun run manuscript:bundle` only for a new edition.
