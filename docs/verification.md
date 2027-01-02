# Verification — reno-nv-intel

Use the [local setup](reproducibility.md#local-checks) with Bun 1.4.2 and the
frozen dependencies. Run the following from a clean checkout.

```bash
bun install --frozen-lockfile
bun run publication:check
bun run validate
bun run documents:check
bun run manuscript:validate-render -- --bundle
bun run pages:export
bun run pages:validate -- .pages
python3 -m pytest -q tests/test_repository_standard.py
```

| Surface | Verified by |
| --- | --- |
| Tests | `bun run test` |
| Manuscript reader | `tests/manuscript-reader.test.ts` checks all ten ordered entries in `docs/manuscript/config.yaml`, receipt-bound source and reader bytes, resolved values and local image destinations. |
| Native manuscript | `bun run manuscript:check` uses `config.json` and the ten numbered sources. See the [reader and render guide](manuscript/README.md) for separate build procedures. |
| Documentation | `python3 -m pytest -q tests/test_repository_standard.py` with pytest checks the API commands, receipt identifiers and reader list. |
| Versioning | The software, offline reader and native draft share the planned `2026.12.31` version. The `0.1.0` packet keeps its own input commitments. See the [release guide](guides/versioning-and-releases.md) before changing any version. |

## Expected results

Verify the archived PDF extraction byte for byte with the
[recorded toolchain](reproducibility.md). A mismatch requires investigation.
Keep the existing evidence intact. Follow the [reader instructions](manuscript/README.md)
to render the PDF and HTML and verify their provenance. Record the revision,
tool versions and any failed checks with the review.
