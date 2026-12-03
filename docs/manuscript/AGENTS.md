# Maintain the Reno evidence manuscript

- Edit the ten numbered sources here. Trace changes to quantitative claims
  through the [claim ledger](claim_ledger.json), [source validation record](../source-validation.md),
  and [reader evidence](template-evidence.json). Preserve the retained source
  clock, the publisher warning, and the distinction between physical PDF
  pages, extracted lines, and legal units.
- Keep the [archived draft packet](../../review/0.1.0-draft/) and its
  [receipt](../../review/0.1.0-draft/review-receipt.json) as a historical
  edition. The offline reader recipe checks every numbered source against
  the retained evidence commitment before staging. If it rejects an edit,
  document the changed source and qualify a new edition with its own evidence.
- Follow the [manuscript README](README.md) for the offline Template reader
  build. It stages the receipt-verified figures, cover, and aggregate
  variables and uses [reader metadata](config.yaml). Check the combined PDF,
  HTML, validation report, and current rendered provenance.
- Use the [native review workflow](../../.github/workflows/manuscript.yml)
  with [native metadata](config.json) when preparing a native review packet.
  That workflow selects its own Template pin and verifies the PDF extractor.
  Keep the native and offline reader receipts with their respective builds.
