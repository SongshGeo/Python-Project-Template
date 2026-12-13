# Configuration Guide

[English](configuration.md) | [中文](https://songshgeo.github.io/Python-Project-Template/zh/doc/configuration/)

This template includes multiple config files for project metadata, tooling, and CI.

## Key Config Files

### pyproject.toml
Central project config: metadata, dependencies, and tool settings.

#### [project] (uv)

```toml
[project]
name = "project-name"
version = "1.0.0"
description = "Project description"
requires-python = ">=3.10,<3.14"
dependencies = [
    "package1>=1.0.0",
    "package2>=2.0.0",
]

# PEP 735 dependency groups: not published as extras
[dependency-groups]
dev = ["pytest>=7.2.1", "ruff>=0.17.7", "pre-commit>=4.6.2"]
docs = ["mkdocs>=1.4.2"]

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"
```

This template is uv-only. Runtime dependencies live under `[project.dependencies]`
(empty in the template); dev and docs tooling live in the `dev` and `docs`
`[dependency-groups]`. Manage them with `uv add` / `uv add --dev` /
`uv add --group docs`. `uv sync` installs runtime + `dev`; `uv sync --all-groups`
also installs `docs`. `uv.lock` is committed and CI installs with `uv sync --locked`.

Hatchling auto-discovers the package at `src/<import_name>/` (`src/songshgeo/`
until the config script renames it), so no explicit packages list is needed.

#### Tool configs

```toml
# Ruff: the only linter/formatter (replaces black, isort, flake8)
[tool.ruff]
line-length = 88
target-version = "py310"

[tool.ruff.lint]
# E/W pycodestyle, F pyflakes, I isort, B bugbear, UP pyupgrade,
# C4 comprehensions, SIM simplify, C90 mccabe complexity.
select = ["E", "W", "F", "I", "B", "UP", "C4", "SIM", "C90"]
ignore = ["E501"]

[tool.ruff.lint.mccabe]
max-complexity = 18

# Interrogate
[tool.interrogate]
fail-under = 80
ignore-init-module = true
```

MyPy has no `[tool.mypy]` section; it runs as a pre-commit hook with
`--ignore-missing-imports`.

### tox.ini
Multi-version test matrix.

```ini
[tox]
envlist = py310, py311, py312, py313
requires = tox-uv>=1.29

[testenv]
# install the project + dev group pinned in uv.lock
runner = uv-venv-lock-runner
dependency_groups = dev
commands = pytest {posargs}
```

Run with `make tox`, `uv run tox` or `uv run tox -e py311`.

### .pre-commit-config.yaml
Git hooks for automated checks.

```yaml
repos:
  - repo: https://github.com/astral-sh/ruff-pre-commit
    rev: v0.17.7
    hooks:
      - id: ruff-check
        args: [--fix]
      - id: ruff-format

  - repo: https://github.com/kynan/nbstripout
    rev: 0.9.2
    hooks:
      - id: nbstripout
        args: ["--keep-output"]

  - repo: https://github.com/pre-commit/pre-commit-hooks
    rev: v6.0.0
    hooks:
      - id: check-ast
      - id: check-toml
      - id: check-yaml
        args: [--unsafe]
      - id: end-of-file-fixer
      - id: trailing-whitespace

  - repo: https://github.com/econchick/interrogate
    rev: 1.7.0
    hooks:
      - id: interrogate
        args: [--verbose, --fail-under=80]

  - repo: https://github.com/pre-commit/mirrors-mypy
    rev: v2.4.1
    hooks:
      - id: mypy
        args: [--ignore-missing-imports]
```

Install and run with `uv run pre-commit install` / `uv run pre-commit run --all-files`.

### makefile
Command shortcuts.

```makefile
# Install deps and init
setup:
    @uv sync --no-install-project   # dev group by default; DOCS=1 adds --group docs
    @make configure-project

# Run tests
test:
    uv run pytest

# Reports
report:
    uv run allure serve tmp/allure_results

# Configure project
configure-project:
    @uv run python scripts/configure_project.py
```

Custom commands example:

```makefile
format:
	@uv run ruff check --fix .
	@uv run ruff format .

typecheck:
	@uv run pre-commit run mypy --all-files

clean:
	@rm -rf build/ dist/ *.egg-info
	@find . -type d -name __pycache__ -exec rm -rf {} +
	@find . -type f -name "*.pyc" -delete

docs:
	@uv run --group docs mkdocs build
```

(The template already ships `make docs` (serve) and `make docs-build` (en + zh).)

### .github/workflows/
GitHub Actions configuration.

All workflows install uv with `astral-sh/setup-uv@v10.4.2`.

#### ci.yml
Runs pre-commit and pytest (Python 3.10–3.13, `uv sync --locked`) on pushes to
`main`/`master`/`dev` and on pull requests.

#### docs.yml
Builds the MkDocs site (English at the root, Chinese under `/zh/`) and deploys it
to GitHub Pages on pushes to `master`/`main` that touch the docs.

#### release-please.yml
Automated release flow (`googleapis/release-please-action@v5`, configured by
`release-please-config.json` + `.release-please-manifest.json`):
1. Create/update the release PR
2. Create the GitHub release and tag when it is merged
3. Publish to PyPI — only when the repo variable `PUBLISH_TO_PYPI` is `"true"`

PyPI secret: `PYPI_TOKEN` (passed to `uv publish` as `UV_PUBLISH_TOKEN`).

## Project-specific Config

### config/config.yaml
The Hydra main configuration. It is a small entry point (about six lines) that
composes platform-specific data source configs via the `ds` config group:

```yaml
defaults:
  - ds: mac
  - _self_
```

`defaults` selects which `ds` config to load (`mac` by default) and `_self_`
lets this file override composed values. Change `ds: mac` to `ds: linux` or
`ds: win` to load a different platform's data source config.

### config/ds/
The `ds` config group holds platform-specific data source configurations:
- `linux.yaml`
- `mac.yaml`
- `win.yaml`

Out of the box these are placeholder files containing only explanatory comments.
Add your platform-specific data paths, connection strings, or dataset locations
to the relevant file.

## Environment Variables

Use a `.env` file (do not commit):

```bash
# .env
DATABASE_URL=postgresql://user:pass@localhost/db
API_KEY=your-api-key
DEBUG=True
```

Load in code:

```python
import os
from dotenv import load_dotenv

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")
```

## IDE Setup

### VS Code (optional)

Install the Ruff extension (`charliermarsh.ruff`), then:

```json
{
  "python.defaultInterpreterPath": "${workspaceFolder}/.venv/bin/python",
  "python.testing.pytestEnabled": true,
  "[python]": {
    "editor.defaultFormatter": "charliermarsh.ruff",
    "editor.formatOnSave": true,
    "editor.codeActionsOnSave": {
      "source.fixAll": "explicit",
      "source.organizeImports": "explicit"
    }
  }
}
```

### PyCharm
1. Set interpreter to project venv
2. Use the Ruff plugin for linting and formatting
3. Configure pytest
4. Enable mypy

## Config Priority
1. CLI args
2. Environment variables
3. `.env`
4. Config files (`config.yaml`)
5. Defaults

## Customization Examples

### Change code style

```toml
[tool.ruff]
line-length = 100
```

### Change Python version

```toml
[project]
requires-python = ">=3.11,<3.14"
```

### Update coverage threshold

```toml
[tool.interrogate]
fail-under = 90
```

### Add a new tool config

```toml
[tool.your-tool]
setting1 = "value1"
setting2 = "value2"
```

## Best Practices
- Version-control all configs
- Keep secrets in env vars
- Document config changes
- Keep team configs consistent
- Lint configs where possible

## Common Questions

### Change dependency versions?

Edit `pyproject.toml`, then:

```bash
uv lock
uv sync
```

Commit the updated `uv.lock`.

### Ignore files/dirs?

```toml
[tool.ruff]
extend-exclude = ["build", "dist"]
```

### Use another Python version?

```bash
pyenv install 3.12.0
pyenv local 3.12.0
```

## Next Steps
- See [Quick Start](quick-start.md)
- Read [Tooling](tools.md)
- Review [Development Guide](development.md)
