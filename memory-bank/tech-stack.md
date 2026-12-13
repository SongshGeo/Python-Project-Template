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

- Python 3.10–3.13 (PEP 563 via `future-annotations`, typing support via `typing-extensions`).
- `uv` for dependency management; **hatchling** build backend (PEP 621). Runtime deps only `typing-extensions`, `future-annotations`.
- Tooling via pre-commit: Ruff (lint incl. isort/pyupgrade/bugbear rules + formatter, code and notebooks; config in `[tool.ruff]`, 88 cols), nbstripout (keep outputs), check-ast/toml/yaml/EOL/trailing-space, interrogate (≥80%), mypy. `pre-commit` and `ruff` are in the dev group, so `uv run pre-commit` works without a global install.
- Quality gates: Mypy (`--ignore-missing-imports`), Interrogate (docstring coverage fail-under 80), docstrings follow Google style.
- Testing harness: Pytest; task orchestration: Tox; notebooks: ipykernel/ipywidgets.
- Versioning/releases: Google Release Please automation.
