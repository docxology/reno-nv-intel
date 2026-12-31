# Versioning and releases

The current software and reader describe version `0.1.0`. The
[release notes](../releases/v0.1.0.md) record its 2026-12-26 publication
date. The [native configuration](../manuscript/config.json) selects the
[archived 0.1.0 draft](../../review/0.1.0-draft/). Its evidence commits to
23 files, including the exact bytes of [package.json](../../package.json).
Changing the version alone invalidates the publication check.

Use CalVer `YYYY.MM.DD[.N]` for the next development edition. First qualify
a new packet separately so that replay of the retained draft can still use
its original inputs. Align `package.json`, `pyproject.toml`, `codemeta.json`,
`CITATION.cff`, the [reader configuration](../manuscript/config.yaml)
and the latest numbered [changelog entry](../../CHANGELOG.md) together.
Use the new edition's real date and add a citation release date only on
publication.

Before release, complete the [verification checks](../verification.md)
and prepare versioned release notes. Tag only with maintainer authorization.
Never move existing tags or minted DOIs.
