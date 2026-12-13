# Tooling Guide

[English](tools.md) | [中文](https://songshgeo.github.io/Python-Project-Template/zh/doc/tools/)

This template bundles a rich toolchain for quality, productivity, and release automation.

## Package Management

### uv

This template uses uv exclusively for package management.

- Very fast installs (10–100x faster than pip)
- Manages envs, deps, and packages in one tool
- Rust-based by astral-sh; PyPI compatible

Common commands:

```bash
uv sync                          # install runtime + dev group
uv sync --all-groups              # also install the docs group
uv add package-name               # add runtime dep
uv add --dev package-name         # add to the dev group
uv add --group docs package-name  # add to the docs group
uv remove package-name            # remove dep
uv run python script.py           # run commands
uv run pytest
uv tree                           # dependency tree
uv pip compile pyproject.toml     # export requirements
```

## Code Quality

### Ruff (lint + format)
- Rust-fast linter/formatter; the only linter/formatter in this template
  (replaces black, isort, flake8 and pyupgrade; lint rules include isort `I`,
  pyupgrade `UP` and bugbear `B`)

```bash
uv run ruff check .
uv run ruff check --fix .
uv run ruff format .
uv run ruff format --check .
uv run pre-commit run ruff-check --all-files
uv run pre-commit run ruff-format --all-files
```

Config: `[tool.ruff]` in `pyproject.toml` (line-length 88, target `py310`).

### MyPy (types)

Runs as a pre-commit hook (`--ignore-missing-imports`):

```bash
uv run pre-commit run mypy --all-files
```

Example annotation:

```python
def greet(name: str) -> str:
    """Greet someone by name."""
    return f"Hello, {name}!"
```

### Interrogate (doc coverage)

```bash
uv run interrogate src/
uv run interrogate --fail-under=80 src/
uv run interrogate --verbose src/
```

Example docstring in practice shown in code block in zh version.

## Testing

### Pytest

```bash
uv run pytest                 # all tests
uv run pytest tests/test_core.py     # file
uv run pytest tests/test_core.py::test_example  # single test
uv run pytest -v              # verbose
uv run pytest --cov=my_project --cov-report=html  # needs `uv add --dev pytest-cov`
uv run pytest --lf            # last failed
uv run pytest -n auto         # parallel; needs `uv add --dev pytest-xdist`
```

Sample test:

```python
import pytest
from my_project.core.example import Example


def test_example():
    """Test example functionality."""
    example = Example(42)
    assert example.get_value() == 42
```

### Tox (multi-Python)

Uses `tox-uv` (`runner = uv-venv-lock-runner`), so each env installs the
locked `dev` group from `uv.lock`.

```bash
make tox                 # or: uv run tox (py310–py313)
uv run tox -e py311      # specific env
uv run tox -p            # parallel
uv run tox list          # list envs
```

### Allure (reports)

```bash
uv run pytest --alluredir=tmp/allure_results
make report
# or
uv run allure serve tmp/allure_results
```

## Documentation

### MkDocs

```bash
make docs                     # dev server (uv run --group docs mkdocs serve)
make docs-build               # static build, en + zh
uv run --group docs mike deploy 3.10  # deploy with mike
```

### Jupyter

```bash
uv run jupyter lab
uv run jupyter notebook
uv run nbstripout --keep-output
```

## Pre-commit (Git hooks)

```bash
uv run pre-commit install
uv run pre-commit run --all-files
uv run pre-commit run ruff-format --all-files
# skip (not recommended)
git commit --no-verify
```

## Performance

### Snakeviz

```python
import cProfile
from snakeviz.cli import main

profiler = cProfile.Profile()
profiler.enable()
# run your code
profiler.disable()
profiler.dump_stats("tmp/profile.stats")
main(["tmp/profile.stats"])
```

## Release Management

### Release Please
- Automated versioning and releases
- Config: `release-please-config.json`; current version in `.release-please-manifest.json`
- Flow: push to `main`/`master` → release PR → merge → release + tag
- PyPI publishing is opt-in: set the repo variable `PUBLISH_TO_PYPI` to `"true"`
  and add the `PYPI_TOKEN` secret

## Configuration Best Practices
- Install pre-commit hooks locally
- CI (`ci.yml`) runs pre-commit (incl. interrogate) and pytest on Python 3.10–3.13
- Keep tool versions aligned across the team

## Troubleshooting
- Ruff is the single lint/format tool; uv replaces pip
- For lint/format conflicts, adjust `[tool.ruff]` in `pyproject.toml`
- Common errors:
  - `command not found: uv`: ensure installed
  - `ModuleNotFoundError`: activate venv and install deps
