# Manuscript figures

Portable publication figure assets mirrored byte-for-byte from
`review/0.1.0-draft/figures/`. The manifest records exact SHA-256 digests and
sizes; `tests/manuscript-figures.test.ts` verifies the mirrored bytes against
both the manifest and the retained review packet, including PNG signatures.

| Asset | Bytes | SHA-256 prefix |
| --- | ---: | --- |
| `architecture.pdf` | 23488 | `950b49c394d10afe…` |
| `architecture.png` | 107865 | `4fbe6cb2226ed987…` |
| `architecture.svg` | 52005 | `7532988e73bbced8…` |
| `corpus-profile.pdf` | 28529 | `6af02be054a9b9ea…` |
| `corpus-profile.png` | 137821 | `02667ef371d3a985…` |
| `corpus-profile.svg` | 78872 | `2203e624f049724e…` |
| `cover.png` | 3324632 | `c8b90093005d2ea2…` |
| `evidence-boundaries.pdf` | 23986 | `d54d9017fa21d25b…` |
| `evidence-boundaries.png` | 111258 | `aea6273802080291…` |
| `evidence-boundaries.svg` | 54739 | `faa7c58923084e2c…` |

The manuscript's numbered sections keep their existing `../output/figures/...`
links for the assembled render workspace; these tracked copies preserve the
published assets alongside the manuscript sources without generated output.
