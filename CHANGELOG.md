# Changelog

All notable changes to `reno-nv-intel` are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/). New development
uses calendar versions. Planned entries describe work under review.

## [Unreleased]

## [2026.12.31] (planned)

### Added

- Generate a separate review packet for the CalVer draft. Its inputs differ
  from the 0.1.0 draft only in the package and native version metadata.
  Preserve the original packet and the observation dates.
- Serve the three analytical figures at the relative paths used by the
  numbered sources and both review packets. Check them against both receipts.

### Changed

- Align the software and manuscript versions and refresh the resolved input
  fingerprint in the offline reader.
- Align CodeMeta with the existing CC BY-SA 4.0 license.

### Fixed

- Include all ten manuscript sections in the offline reader order. Verify
  resolved values and local figure links against the retained draft.
- Replace the API scaffold with the Reno commands and deployment contracts,
  and align shared reference links with the locked revision.

## [0.1.0] - 2026-12-26

### Added

- Docxology public-repository standard surfaces: `docs/`, `docs/manuscript/`,
  `docs/api/`, `docs/guides/`, verification notes, citation metadata, tests/CI
  baseline, and version alignment.
