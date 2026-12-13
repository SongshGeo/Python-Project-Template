# Python Project Template

[English](README.md) | [中文](README.zh.md)

A modern Python project template with batteries included: tooling, docs, tests, CI, and packaging.

**Take the interactive tour:** <https://songshgeo.github.io/Python-Project-Template/>
shows every part of the template on one transit map, in English and Chinese.

## Quick Start

### 1) Install uv

```bash
# Install uv (fast, modern)
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### 2) Create a new project

```bash
# Clone this template
git clone https://github.com/SongshGeo/Python-Project-Template.git my-project
cd my-project

# Initialize the project (configure name/description)
make setup

# Manual configuration (optional, if make setup is skipped)
make configure-project
# or run directly (uv installs the dev group automatically)
uv run python scripts/configure_project.py --name my-project --description "..."
```

**What the config script does**
- Update `[project]` name/description in `pyproject.toml`
- Rename the package `src/songshgeo/` → `src/<import_name>/` (`my-project` → `my_project`)
- Reset the version to `0.1.0` (`pyproject.toml` + `.release-please-manifest.json`)
- Set the docs site name in `zensical.toml`
- Replace `README.md` and `README.zh.md` with your title and description
- Clear `CHANGELOG.md`
- Delete template-only files: the tour site (`template-site/`), its workflow
  and `.github/FUNDING.yml`; then check the copyright holder in `LICENSE`

**The script will ask for**
- **Project name**: used in package/config
- **Project description**: short project summary

### Optional: install dependencies only

```bash
uv sync               # runtime + dev group
uv sync --all-groups  # also the docs group
```

### 3) Develop

```bash
# Run tests
make test

# View test report
make report

# Run pre-commit checks
uv run pre-commit run --all-files
```

## Use with Claude Code

This template ships with a Claude Code workflow so you can configure and drive a
project through **skills** instead of memorizing commands.

1. Apply/clone the template and open the folder in Claude Code.
2. Run the **`setup-project`** skill — it collects the project name/description,
   installs dependencies, sets up pre-commit, installs the recommended external
   skills (`npx skills@latest add SongshGeo/skills`), and initializes the shared
   memory bank.
3. For an **existing** project built from an older version of this template, run
   the **`upgrade-project`** skill instead (idempotent migration).

Coding standards live in [`AGENTS.md`](AGENTS.md), the single source read by
Claude Code (via [`CLAUDE.md`](CLAUDE.md), which also indexes the skills),
Cursor and other agents; the persistent plan → architect → progress context
lives in [`memory-bank/`](memory-bank/). See
[`.claude/recommended-skills.md`](.claude/recommended-skills.md) for the external
skills.

## Project Structure

```shell
.
├── src/
│   └── songshgeo/          # Package (renamed to your import name on setup)
│       ├── api/            # API layer
│       ├── core/           # Core logic
│       └── __init__.py
├── tests/                  # Tests
│   ├── conftest.py         # pytest config
│   └── helper.py           # test helpers
├── config/                 # Configuration
│   └── config.yaml         # Main config
├── docs/                   # Your project's docs (skeleton, Zensical)
├── scripts/                # Utility scripts
│   └── configure_project.py
├── pyproject.toml          # Project config (uv, PEP 621/735, ruff)
├── uv.lock                 # Locked dependencies (committed)
├── tox.ini                 # Multi-Python testing (tox-uv)
├── zensical.toml           # Docs site config
├── AGENTS.md               # Rules for AI agents (CLAUDE.md imports it)
├── template-site/          # The interactive tour (template only, removed on setup)
├── makefile                # Make shortcuts
└── README.md               # This file
```

## Features

1. Makefile automation
2. Hydra-friendly config management
3. pytest unit tests
4. allure reports
5. nbstripout for notebooks (keep outputs)
6. pre-commit for linting
7. Zensical for docs (successor to Material for MkDocs)
8. uv package manager
9. interrogate doc coverage
10. Jupyter for analysis
11. snakeviz profiling
12. ruff for linting, import sorting and formatting
13. mypy type checking
14. tox (tox-uv) for Python 3.11-3.14 matrix
15. GitHub Actions CI: pre-commit + tests on 3.11-3.14
16. release-please versioning (opt-in PyPI publishing)
17. Interactive bilingual tour of the template (not inherited by your project)

## Common Commands

### Dev workflow

```bash
# Install all deps
make setup

# Run tests
make test

# Matrix tests (Python 3.11-3.14)
make tox

# Test report
make report

# Configure project metadata
make configure-project

# Serve docs
make docs
```

**Note:** The Makefile uses uv. If uv isn't installed, it prints an install hint.

### Using uv (recommended)

```bash
# Install deps (runtime + dev group; add --all-groups for docs)
uv sync

# Run tests
uv run pytest

# Run any Python command
uv run python your_script.py

# Add a dependency
uv add package-name

# Add a dev dependency (PEP 735 dependency group)
uv add --dev package-name
```

### Code quality

```bash
# Install pre-commit hooks
uv run pre-commit install

# Run all checks
uv run pre-commit run --all-files

# Run specific checks
uv run ruff check --fix .                      # lint (+ import sorting)
uv run ruff format .                           # format
uv run pre-commit run interrogate --all-files  # doc coverage
```

### Multi-Python testing

```bash
# All versions (via Makefile)
make tox

# Specific version
make tox-e pyversion=py311

# List envs
make tox-list

# Direct tox
uv run tox           # all versions
uv run tox -e py311  # Python 3.11
uv run tox list      # show envs
uv run tox -p        # parallel
```

## Documentation

There are two kinds of documentation here, and only one follows you:

- **The template tour** — <https://songshgeo.github.io/Python-Project-Template/>,
  built from `template-site/` (plain HTML/CSS/JS, no build step) and published
  by `template-site.yml` only in this repository. Setup deletes both.
- **Your project's docs** — `docs/` plus `zensical.toml`, a short skeleton built
  with [Zensical](https://zensical.org).

### Your docs, locally

```bash
make docs         # live-reload preview at http://localhost:8000
make docs-build   # strict build into site/
```

### Your docs, on GitHub Pages

`docs.yml` builds and deploys `docs/` when docs change on `main`/`master`.
Set **Settings → Pages → Source** to **GitHub Actions** once.

### Releases

release-please opens a release PR from Conventional Commits on `master`;
merging it tags the release. To also publish to PyPI, set the repository
variable `PUBLISH_TO_PYPI=true` and the secret `PYPI_TOKEN`.

## FAQ

### Q: How to start a new project?
A: Run `make setup` to configure and install deps.

### Q: How to add dependencies?

```bash
uv add package-name          # runtime deps
uv add --dev package-name    # dev deps
```

### Q: How to run tests?

```bash
make test        # via Make
uv run pytest    # direct
```

## Contributing

Contributions welcome! Steps:

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit (`git commit -m 'feat: add amazing feature'`)
4. Push (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure:
- All linters pass
- Tests are added/updated
- Docs are updated
- Follow coding guidelines

## License

MIT License. See [LICENSE](LICENSE).

## Author

- **SongshGeo** - [GitHub](https://github.com/SongshGeo) - [Website](https://cv.songshgeo.com/)
