# Quick Start Guide

[English](quick-start.md) | [中文](https://songshgeo.github.io/Python-Project-Template/zh/doc/quick-start/)

A step-by-step guide to get productive with this Python project template.

## Prerequisites

- **Python 3.10-3.13** (3.11 recommended)
- **Git**
- **uv** (this template is uv-only)

## Step 1: Install uv

uv is a blazing-fast Python package manager written in Rust.

```bash
# Install uv
curl -LsSf https://astral.sh/uv/install.sh | sh

# Verify
uv --version
```

## Step 2: Create a new project

```bash
# Clone the template
git clone https://github.com/SongshGeo/Python-Project-Template.git my-project
cd my-project

# Optional: reset git history
rm -rf .git
git init
```

## Step 3: Configure the project

```bash
make configure-project
# or run directly (non-interactive)
uv run python scripts/configure_project.py --name my-awesome-project \
    --description "An awesome Python project"
```

Without `--name`/`--description` the script asks for:
- **Project name** (e.g., `my-awesome-project`)
- **Project description** (e.g., `An awesome Python project`)

What it does:
1. Update `name` and `description` in `pyproject.toml` `[project]`
2. Rewrite `README.md`
3. Clear `CHANGELOG.md`
4. Reset the version to `0.1.0` in `pyproject.toml` and `.release-please-manifest.json`
5. Rename the package directory `src/songshgeo/` → `src/<import_name>/`
   (e.g. `my-awesome-project` → `src/my_awesome_project/`)

Example output:

```
Project name: my-awesome-project
Project description: An awesome Python project
✓ Updated pyproject.toml
✓ Reset version to 0.1.0 in pyproject.toml
✓ Reset version to 0.1.0 in .release-please-manifest.json
✓ Renamed src/songshgeo to src/my_awesome_project

✨ Project configuration completed!
```

### With Claude Code

If you use [Claude Code](https://claude.com/claude-code), the whole bootstrap can be
driven by a skill instead of running the commands by hand:

1. Create your project from this template and open it in Claude Code.
2. Run the `setup-project` skill. It will:
   - configure the project name and description;
   - install dependencies with `uv sync`;
   - install the pre-commit hooks;
   - run `npx skills@latest add SongshGeo/skills` to install the recommended
     external skills;
   - initialize the `memory-bank/`;
   - run the test suite to verify everything works.

Already have an older project generated from this template? Run the
`upgrade-project` skill to migrate it to the new uv-only + Claude Code workflow.

!!! tip "Collaboration context hub"
    The root `AGENTS.md` (coding standards, shared by all agents), `CLAUDE.md`
    (imports it and indexes the Claude skills) and the top-level `memory-bank/`
    are the shared context hub for working with AI agents.

## Step 4: Install dependencies

```bash
# Runtime + dev group (default)
uv sync

# Also install the docs group
uv sync --all-groups
```

## Step 5: Set up Git hooks

```bash
uv run pre-commit install
uv run pre-commit run --all-files
```

## Step 6: Verify setup

```bash
# Using Makefile
make test

# Or directly
uv run pytest
```

Test report:

```bash
make report
```

## Step 7: Start developing

### Project layout

```
src/my_awesome_project/   # renamed from src/songshgeo/
├── core/          # Core logic
└── api/           # API layer
tests/
├── conftest.py             # pytest config
├── test_configure_project.py  # config script tests
└── test_*.py               # other tests
```

### Current tests

- `tests/test_configure_project.py` verifies the config script.

Run tests:

```bash
make test
# or
uv run pytest
```

### Add new features

1. Add code under `src/<import_name>/`
2. Add matching tests under `tests/`
3. Run tests

Example test:

```python
# tests/test_my_module.py
def test_my_function():
    """Test my function."""
    from my_awesome_project.my_module import my_function

    assert my_function() == expected_value
```

### Add dependencies

```bash
uv add numpy pandas                # runtime deps
uv add --dev pytest-cov            # dev group
uv add --group docs mkdocs         # docs group
```

### Run code

```bash
uv run python -m my_awesome_project.main

# Or activate virtual env
source .venv/bin/activate
```

## Step 8: Code quality

### Multi-version testing

```bash
make tox                      # Python 3.10-3.13
make tox-e pyversion=py311    # specific version
make tox-list                 # list envs
```

### Automated checks

```bash
uv run pre-commit run --all-files
uv run pre-commit run ruff-check --all-files
uv run pre-commit run ruff-format --all-files
uv run pre-commit run interrogate --all-files
```

### Manual tools

```bash
uv run ruff check --fix .
uv run ruff format .
uv run pre-commit run mypy --all-files
uv run interrogate src/
```

## Next steps

- Read [Tooling](tools.md)
- See [Configuration](configuration.md)
- Review [Development Guide](development.md)
- Check [Deployment](deployment.md)

## FAQ

### Which package manager does the template use?
This template uses uv exclusively. uv is a blazing-fast (Rust) manager that handles
environments, dependencies, and packaging in a single tool.

### Where is the virtualenv?
uv creates `.venv` by default.

Check which interpreter it uses:

```bash
uv run python -c "import sys; print(sys.executable)"
```

### Add more Python versions?

Edit `tox.ini` `envlist`:

```ini
envlist = py310, py311, py312, py313
```

### Generate docs?

```bash
make docs          # uv run --group docs mkdocs serve
make docs-build    # builds en + zh
```

Docs output to `site/`.

### Publish to PyPI?

See [Deployment](deployment.md) for the PyPI section.
