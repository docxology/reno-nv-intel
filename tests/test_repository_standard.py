"""Repository-standard sanity tests for compliance-reno-nv-intel."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def test_required_docs_exist() -> None:
    for rel in (
        "docs/README.md",
        "docs/repository-standard.md",
        "docs/documentation-index.md",
        "docs/verification.md",
        "docs/manuscript/config.yaml",
        "docs/manuscript/references.bib",
        "docs/api/README.md",
        "docs/api/index.md",
    ):
        assert (ROOT / rel).is_file(), rel


def test_manuscript_sections_exist() -> None:
    text = (ROOT / "docs" / "manuscript" / "config.yaml").read_text(encoding="utf-8")
    # The Bun reader test parses YAML and verifies the archived byte commitments.
    block = text.partition("\nfiles:\n")[2].partition("\npublication:")[0]
    listed = [line.strip().removeprefix("- ") for line in block.splitlines() if line.strip()]
    base = ROOT / "docs" / "manuscript"
    canonical = sorted(path.name for path in base.glob("[0-9][0-9]_*.md"))
    assert len(canonical) == 10
    assert [name.removeprefix("reader-") for name in listed] == canonical
    for name in listed:
        body = (base / name).read_text(encoding="utf-8")
        assert body.strip() and not re.search(r"\{\{[^{}]+\}\}|<<[A-Z][A-Z0-9_]*>>", body), name


def test_api_index_tracks_reno_commands_and_source_identity() -> None:
    index = (ROOT / "docs/api/index.md").read_text(encoding="utf-8")
    package = json.loads((ROOT / "package.json").read_bytes())
    commands = set(re.findall(r"`bun run ([a-z:-]+)", index))
    assert {"status", "documents:check", "pages:export", "pages:validate", "manuscript:check"} <= commands
    assert commands <= package["scripts"].keys()
    for path in ("scripts/region.ts", "region.json", "documents.json", "pages-data/documents/input.json"):
        assert f"](../../{path})" in index
    record = json.loads((ROOT / "pages-data/documents/input.json").read_bytes())
    assert record["acquiredAt"] in index
    assert record["documents"][0]["pdfSha256"] in index
    pin = package["dependencies"]["region-intel"].split("#", 1)[1]
    guide = (ROOT / "docs/api/README.md").read_text(encoding="utf-8")
    assert f"region-intel/blob/{pin}/docs/api-reference.md" in guide
