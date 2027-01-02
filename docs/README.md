# Reno NV Intel documentation

The regional consumer applies the pinned [region-intel engine](https://github.com/docxology/region-intel/tree/c4074cc7041ee975f434342229c49609a694e6b3)
to Reno's identity, source policy, and retained evidence. The consumer contains
configuration, public inputs, a thin command importer, and deployment-specific
scholarship.

| Guide | What it covers |
|---|---|
| [Operating and verification guide](reproducibility.md) | Frozen dependencies, offline native checks, static exports, and build outputs. |
| [Architecture](architecture.md) | The shared engine, consumer-local policy, and artifact custody. |
| [Interfaces](api/README.md) | Reno commands, deployment inputs, retained documents, static Pages, and the pinned shared API. |
| [Source and coverage policy](sources.md) | Jurisdictions, documented source bounds, and unavailable or stale states. |
| [Source validation](source-validation.md) | Recorded source checks and extraction limits. |
| [Manuscript and render guide](manuscript/README.md) | Canonical sections, citations, figures, and pinned PDF/HTML verification. |
| [Maintenance backlog](TODO.md) | Pending deployment work. |

The [deployment](../region.json) declares the source catalog and allowed monitors.
The [civic profile](../configs/reno-civic.json) and [collection policy](../configs/reno-region.json)
set the identity and operating bounds. The [document catalog](../documents.json)
binds the retained City Title 18 edition. The [current review draft](../review/2026.12.31-draft/) uses that same evidence.
The [archived review packet](../review/0.1.0-draft/) contains the previously built
PDF, complete offline HTML, figures, and receipts. See the [review packet guide](../review/README.md)
and [link-check exclusion manifest](../review/link-check-exclusions.json) for its
generated-artifact link policy.
