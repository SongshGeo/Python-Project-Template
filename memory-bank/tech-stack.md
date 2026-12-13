<!--
Purpose:
- Summarize the chosen tech stack (libraries/tools) and the rationale for key selections.

Audience:
- Contributors onboarding or evaluating dependency/stack changes.

Usage:
- Update when adding/removing major dependencies or changing runtime/build tooling.
-->
# Tech-stack documentation

## Develop Env Stack

- Python 3.11–3.14 (3.10 reached end of life in Oct 2026; use `from __future__ import annotations` where needed; no backport packages).
- `uv` for dependency management; **hatchling** build backend (PEP 621). The template has no runtime dependencies; dev/docs tooling lives in PEP 735 `[dependency-groups]`, and `uv.lock` is committed.
- Docs: Zensical (successor to Material for MkDocs, which is in maintenance mode) in the `docs` group; it needs Python ≥ 3.11, set via `[tool.uv.dependency-groups]`. The template's own showcase is a build-free static site in `template-site/`.
- Tooling via pre-commit: Ruff (lint incl. isort/pyupgrade/bugbear rules + formatter, code and notebooks; config in `[tool.ruff]`, 88 cols), nbstripout (keep outputs), check-ast/toml/yaml/EOL/trailing-space, interrogate (≥80%), mypy. `pre-commit` and `ruff` are in the dev group, so `uv run pre-commit` works without a global install.
- Quality gates: Mypy (`--ignore-missing-imports`), Interrogate (docstring coverage fail-under 80), docstrings follow Google style.
- Testing harness: Pytest; task orchestration: Tox; notebooks: ipykernel/ipywidgets.
- Versioning/releases: Google Release Please automation.
