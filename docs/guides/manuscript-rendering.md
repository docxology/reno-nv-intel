# Manuscript rendering

Manuscript sources live in `docs/manuscript/`:

- `config.yaml` — paper metadata (`paper.title`, `paper.version`, `authors`, `files`)
- `references.bib` — bibliography
- sections listed in `files`
- `figures/` — figure assets or registry

Follow the [Reno reader guide](../manuscript/README.md) for the complete
ten-section order, retained evidence and verified figure paths. Run
`bun test tests/manuscript-reader.test.ts` before rendering. The native
`manuscript:check` command separately validates the numbered source files
with `config.json`.

Validate that every listed section exists, is non-empty, and has no unresolved
placeholders (`{{token}}` or `<<TOKEN>>`). Render the manuscript offline to
Markdown/HTML (and PDF when Pandoc and XeLaTeX are available), describing the
rendered outputs with SHA-256 digests in a deterministic manifest.
