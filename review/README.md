# Retained review packets

`0.1.0-draft/` is an immutable rendered review packet produced by the pinned
Template pipeline. Its Markdown sections are generated artifacts whose image
links use the renderer's `../output/figures/` layout while the rendered figures
are stored beside the packet under `0.1.0-draft/figures/`. The packet is bound by
`review-receipt.json` and `validateRegionalRender`; do not hand-edit it.

Source-only Markdown link checks must exclude the archived packet via
[`link-check-exclusions.json`](link-check-exclusions.json). To refresh it, run
the documented native package render (`bun run manuscript:bundle`) with the
pinned Template toolchain, which regenerates the packet and receipt together.
