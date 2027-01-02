# Composable Civic Evidence for Reno, Nevada

The ten numbered Markdown files in this directory are the canonical manuscript.
Start with the [abstract](00_abstract.md), then read the [methods](02_methods.md),
[results](03_results.md), and [limitations](05_limitations_and_ethics.md).
The [bibliography](references.bib) and [claim ledger](claim_ledger.json) bind
the paper's references and evidence locations. The
[archived native packet](../../review/0.1.0-draft/) retains the exact historical
PDF, HTML, receipts, and figures.

The shared regional engine reads [its native metadata](config.json). The
[Template reader metadata](config.yaml), [preamble](preamble.md), and
[figure registry](figure_registry.json) support the local PDF and HTML build
with the documentation-standardization Template pin. Both use the same prose.
The [native draft](../../review/2026.12.31-draft/) and offline reader use
the planned version `2026.12.31`. The original source dates remain in force.
Copies of three figures under `docs/output/figures/` and `review/output/figures/`
resolve the numbered sources' and review packets' links before staging.

## Read all ten sections offline

The ordered `files` list in [config.yaml](config.yaml) is ready for a reader
that consumes Markdown directly. It uses the numbered source whenever that
file is already portable. The abstract, methods, results, reproducibility
section and appendix use flat `reader-` copies. The native loader admits only
the `figures/` subdirectory and requires exactly ten numbered sources with
evidence tokens. Keep those sources and the archived packet unchanged when
refreshing the reader copies.

Treat the copies as generated files. To reproduce one, verify the corresponding
[current native section](../../review/2026.12.31-draft/) against
[its receipt](../../review/2026.12.31-draft/review-receipt.json). Copy its resolved
text, changing only Markdown image destinations from `../output/figures/`
to `figures/` for the [local mirrors](figures/README.md). From the project
root, run `bun test tests/manuscript-reader.test.ts tests/manuscript-figures.test.ts`.
The tests compare the ordered list and reader bytes with the canonical
sources, current draft variables, receipt and figure files. Changed source evidence
requires a newly qualified edition. Keep the original source clocks and the
[recorded PDF stream warning](../source-validation.md) with the edition.

## Render and validate the current draft

Prepare uv, XeLaTeX, and a compatible Pandoc and pandoc-crossref pair using the
[pinned Template run guide](https://github.com/docxology/template/blob/87704feae0a4490ef7dad9c931d268e8c30273c2/docs/RUN_GUIDE.md).
The local reader build used Pandoc 3.1.13 and pandoc-crossref 0.3.17.1.
From the Reno checkout, register a clean copy with Template:

```sh
reno_source=$(pwd)
git clone https://github.com/docxology/template.git ../template-render
cd ../template-render
git checkout --detach 87704feae0a4490ef7dad9c931d268e8c30273c2
uv sync --locked --no-dev --python 3.14
git -C "$reno_source" worktree add --detach "$PWD/projects/working/reno-nv-intel" HEAD
```

From the Template checkout, stage only the archived aggregate variables and
the three published manuscript figures plus the cover. The [reader evidence](template-evidence.json)
also supplies source-backed numeric fields such as the archived HTTP status and
engine limits. The evidence and figure
hashes are checked against the current draft receipt, and every numbered source is
checked against the evidence commitment before the Template helper resolves it.

```sh
uv run --no-sync python - <<'PY'
import hashlib
import json
from pathlib import Path
from shutil import copyfile

import yaml

from infrastructure.rendering.manuscript_injection import write_resolved_manuscript_tree

root = Path("projects/working/reno-nv-intel")
native = json.loads((root / "docs/manuscript/config.json").read_bytes())
archive = root / "review" / (native["version"] + "-draft")
receipt = json.loads((archive / "review-receipt.json").read_bytes())

def receipt_member(name):
    data = (archive / name).read_bytes()
    if hashlib.sha256(data).hexdigest() != receipt["files"][name]:
        raise ValueError(f"Retained packet member differs from its receipt: {name}")
    return data

evidence = json.loads(receipt_member("evidence.json"))
if evidence["inputFingerprint"] != receipt["inputFingerprint"]:
    raise ValueError("Retained input commitments differ")

source = root / "docs/manuscript"
if receipt["version"] != native["version"] or not receipt["rendered"]:
    raise ValueError("Native draft version or rendering status differs")
for relative, record in evidence["files"].items():
    path = (root / relative).resolve()
    if not path.is_relative_to(root.resolve()) or hashlib.sha256(path.read_bytes()).hexdigest() != record["sha256"]:
        raise ValueError(f"Draft input differs from its evidence: {relative}")

figures = root / "output/figures"
figures.mkdir(parents=True)
for name in ("architecture", "corpus-profile", "evidence-boundaries", "cover"):
    (figures / f"{name}.png").write_bytes(receipt_member(f"figures/{name}.png"))
copyfile(source / "figure_registry.json", figures / "figure_registry.json")

variables = evidence["variables"]
staged = write_resolved_manuscript_tree(root, variables)
# Each generated reader copy must agree with the hydrated canonical source.
# Keep only the canonical one in the temporary Template build.
for generated in staged.glob("reader-*.md"):
    canonical = staged / generated.name.removeprefix("reader-")
    if generated.read_bytes().replace(b"](figures/", b"](../figures/") != canonical.read_bytes():
        raise ValueError(f"Reader copy differs from the staged text of {canonical.name}")
    generated.unlink()
config = staged / "config.yaml"
order = yaml.safe_load(config.read_text(encoding="utf-8"))
order["files"] = [name.removeprefix("reader-") for name in order["files"]]
numbered = sorted(path.name for path in source.glob("[0-9][0-9]_*.md"))
if len(numbered) != 10 or order["files"] != numbered:
    raise ValueError("Staged reader must list the ten numbered sources in order")
if not all((staged / name).is_file() for name in numbered):
    raise ValueError("A numbered source is missing from the staged reader")
config.write_text(
    "# Generated manuscript ordering\n" + yaml.safe_dump(order, sort_keys=False),
    encoding="utf-8",
)
data = root / "output/data"
data.mkdir()
aggregate = {
    name: int(value) for name, value in variables.items()
    if (name.startswith("CODE_") and value.isdecimal())
    or name in {"SOURCE_COUNT", "MONITOR_COUNT"}
}
(data / "retained-aggregate.json").write_text(json.dumps(aggregate) + "\n")
copyfile(source / "template-evidence.json", data / "reader-evidence.json")
PY

uv run --no-sync python scripts/pipeline/stage_03_render.py --project working/reno-nv-intel --skip-manuscript-hydration
uv run --no-sync python scripts/pipeline/stage_04_validate.py --project working/reno-nv-intel
```

The working checkout receives `output/pdf/reno-nv-intel_combined.pdf`,
`output/web/index.html`, and the validation and provenance reports in
`output/reports/`. The archived native packet records its own historical
Template pin. The additional reader build verifies the retained aggregate
evidence offline.
