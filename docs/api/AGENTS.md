# Working on Reno interface documentation

- Verify command and configuration claims against the [Bun manifest](../../package.json),
  [importer](../../scripts/region.ts), and [deployment](../../region.json). Keep
  shared TypeScript and HTTP contracts linked to the [installed revision](https://github.com/docxology/region-intel/blob/51b18faeec1454e80a533795c6e3859eaeb5fc9b/docs/api-reference.md).
- Keep custody and extraction claims tied to the [document catalog](../../documents.json),
  [public input record](../../pages-data/documents/input.json), and [source-validation
  guide](../source-validation.md). Report physical PDF pages and extracted lines
  using the retained receipt's units.
- Run the [documented native checks](../reproducibility.md#local-checks)
  for an interface change. Record the local export and hosted deployment against
  the revision each one checked.
