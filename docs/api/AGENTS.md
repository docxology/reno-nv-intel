# Working on Reno interface documentation

- Verify command and configuration claims against the [Bun manifest](../../package.json),
  [importer](../../scripts/region.ts), and [deployment](../../region.json). Keep
  shared TypeScript and HTTP contracts linked to the [installed revision](https://github.com/docxology/region-intel/blob/c4074cc7041ee975f434342229c49609a694e6b3/docs/api-reference.md).
- Keep custody and extraction claims tied to the [document catalog](../../documents.json),
  [public input record](../../pages-data/documents/input.json), and [source-validation
  guide](../source-validation.md). Report physical PDF pages and extracted lines
  using the retained receipt's units.
- Run the [documented native checks](../reproducibility.md#local-checks)
  for an interface change. Record the local export and hosted deployment against
  the revision each one checked.
