# Versioning and releases

The [2026.12.31 draft](../../review/2026.12.31-draft/) is under review.
Its date identifies software development. The source observations and
publication history keep their original dates. See the
[0.1.0 release notes](../releases/v0.1.0.md) for the 2026-12-26 release.

## Replay the historical draft

The [archived receipt](../../review/0.1.0-draft/review-receipt.json) binds
the original 23 inputs through its evidence file. The current package and
native configuration carry a different version. To verify the historical
packet, start a separate checkout of the
[original inputs](https://github.com/docxology/reno-nv-intel/tree/74804ca6bf3ca9232ab6259cccac5afb2258c46d)
and follow the [toolchain guide](../reproducibility.md) there. Use
`bun run publication:check` and `bun run manuscript:validate-render -- --bundle`.
Keep the archived packet intact.

## Prepare the next development draft

1. Choose a new `YYYY.MM.DD`. The pinned regional engine accepts three
   numeric components. Use a later date for a distinct draft.
2. Align `package.json`, `pyproject.toml`, `codemeta.json`, `CITATION.cff`,
   both manuscript configurations and the first numbered changelog entry.
   Use `## [YYYY.MM.DD] (planned)` and omit `date-released` until publication.
3. In a separate clean checkout, prepare the [native toolchain](../reproducibility.md).
   Check that the new draft directory is unused. Run `bun run manuscript:bundle`
   to generate the packet and receipt together. Verify it with
   `bun run manuscript:validate-render -- --bundle`. Never edit receipt members.
4. Refresh the [offline reader](../manuscript/README.md) from the verified
   packet. Check that each shared image destination still matches every
   packet that uses it. Preserve prior assets if a new figure differs.
5. Stage the new packet and inputs, run `bun run publication:check -- --staged`,
   and complete the [verification checks](../verification.md) on the commit.
   Obtain independent review and passing CI. A successful render does not
   authorize a release.

Prepare versioned notes and record the actual publication date at release.
Tag only with maintainer authorization. Never move existing tags or minted DOIs.
