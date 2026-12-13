# Deployment Guide

[English](deployment.md) | [中文](https://songshgeo.github.io/Python-Project-Template/zh/doc/deployment/)

How to build, test, and ship the project.

## Local Build

### Install dependencies

```bash
uv sync                 # runtime + dev group
uv sync --all-groups    # also the docs group
```

### Run tests

```bash
make test           # via Make
uv run pytest       # direct
make report         # allure report
```

### Code quality

```bash
uv run pre-commit run --all-files   # ruff, interrogate, mypy, file checks
uv run ruff format .
uv run ruff check .
uv run interrogate src/
```

## Build Packages

```bash
uv build            # wheel + sdist
ls dist/
```

### Verify build

```bash
tar -tzf dist/*.tar.gz
uv run --isolated --no-project --with dist/*.whl python -c "import my_project"
```

## Versioning

### Automated (recommended)

Using [release-please](https://github.com/googleapis/release-please):
1. Commit to `main`/`master` (Conventional Commits drive the version bump)
2. Release PR auto-created (`googleapis/release-please-action@v5`)
3. Merge → GitHub release + tag

Config: `release-please-config.json`; current version: `.release-please-manifest.json`.
Don't hand-edit `CHANGELOG.md` or the version when using this flow.

### Manual

```bash
# Update pyproject.toml version
# version = "1.2.0"

# keep .release-please-manifest.json in sync
git add pyproject.toml .release-please-manifest.json CHANGELOG.md
git commit -m "chore: bump version to 1.2.0"
git tag -a v1.2.0 -m "Release version 1.2.0"
git push origin main --tags
```

## Publish to PyPI

### Set token
1. Create token in PyPI
2. Add to GitHub Secrets: `PYPI_TOKEN`
3. Set the repository variable `PUBLISH_TO_PYPI` to `"true"`
   (Settings → Secrets and variables → Actions → Variables)

### Automatic publish
Triggered by `.github/workflows/release-please.yml` when a release is created,
and only if `PUBLISH_TO_PYPI` is `"true"`. The job runs `uv build` and
`uv publish` with `UV_PUBLISH_TOKEN` set from `PYPI_TOKEN`.

### Manual publish

#### uv
```bash
uv build
uv publish --token YOUR_PYPI_TOKEN
uv publish --publish-url https://test.pypi.org/legacy/   # TestPyPI
```

#### twine
```bash
uvx twine upload dist/*
uvx twine upload --repository testpypi dist/*
```

## Compatibility Testing

### tox
```bash
make tox                # or: uv run tox (py3.10-3.13)
uv run tox -e py311     # single env
uv run tox -p           # parallel
uv run tox --notest     # create envs only, skip tests
```

### CI example

```yaml
name: Test
on: [push, pull_request]

jobs:
  test:
    runs-on: ${{ matrix.os }}
    strategy:
      matrix:
        os: [ubuntu-latest, macos-latest, windows-latest]
        python-version: ['3.10', '3.11', '3.12', '3.13']
    steps:
      - uses: actions/checkout@v7
      - name: Install uv
        uses: astral-sh/setup-uv@v10.4.2
        with:
          python-version: ${{ matrix.python-version }}
          enable-cache: true
      - name: Install dependencies
        run: uv sync --locked
      - name: Run tests
        run: uv run pytest
      - name: Run checks
        run: uv run pre-commit run --all-files
```

## Container Deployment

### Example Dockerfile

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY --from=ghcr.io/astral-sh/uv:latest /uv /usr/local/bin/uv
COPY pyproject.toml uv.lock README.md ./
COPY src/ ./src/
RUN uv sync --locked --no-dev
CMD ["uv", "run", "python", "-m", "my_project.main"]
```

Build and run:

```bash
docker build -t myapp:latest .
docker run -p 8000:8000 myapp:latest
```

## CI/CD

The template ships three workflows in `.github/workflows/`: `ci.yml` (tests and
checks), `docs.yml` (GitHub Pages) and `release-please.yml` (releases, opt-in PyPI).

### Test workflow (`ci.yml`, abridged)

```yaml
name: CI
on:
  push:
    branches: [main, master, dev]
  pull_request:

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: astral-sh/setup-uv@v10.4.2
        with:
          python-version: "3.12"
          enable-cache: true
      - run: uv sync --locked
      - run: uv run pre-commit run --all-files --show-diff-on-failure

  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        python-version: ["3.10", "3.11", "3.12", "3.13"]
    steps:
      - uses: actions/checkout@v7
      - uses: astral-sh/setup-uv@v10.4.2
        with:
          python-version: ${{ matrix.python-version }}
          enable-cache: true
      - run: uv sync --locked
      - run: uv run pytest
```

### Docs deployment (example)

```bash
make docs                # preview (uv run --group docs mkdocs serve)
make docs-build          # build en (site root) + zh (site/zh/)
uv run --group docs mike deploy 3.10 -p
```

GitHub Pages workflow (`docs.yml`, abridged; runs on pushes to `master`/`main`
that touch the docs and publishes to
<https://songshgeo.github.io/Python-Project-Template/>):

```yaml
name: Deploy Docs
on:
  push:
    branches: [main, master]
    paths: ["docs/**", "mkdocs.*.yml", "src/**", "pyproject.toml", "uv.lock"]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v7
      - uses: astral-sh/setup-uv@v10.4.2
        with:
          python-version: "3.12"
          enable-cache: true
      - run: uv sync --locked --group docs
      - name: Build docs (en at root, zh under /zh/)
        run: |
          uv run --group docs mkdocs build --strict -f mkdocs.en.yml
          uv run --group docs mkdocs build --strict -f mkdocs.zh.yml
      - uses: actions/configure-pages@v6
      - uses: actions/upload-pages-artifact@v5
        with:
          path: ./site
      - id: deployment
        uses: actions/deploy-pages@v5
```

## Environment Checklist
- Use production-ready WSGI server (e.g., Gunicorn)
- Enable HTTPS
- Configure logging
- Set environment variables
- Monitoring and alerts
- Backups
- Firewalls

### Environment variables

```bash
# .env.production
DATABASE_URL=postgresql://user:pass@host:5432/dbname
SECRET_KEY=your-secret-key
DEBUG=False
LOG_LEVEL=INFO
```

## Monitoring & Logging

```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    handlers=[logging.FileHandler("app.log"), logging.StreamHandler()],
)
```

Health check example:

```python
from flask import Flask

app = Flask(__name__)


@app.route("/health")
def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}, 200
```

## Troubleshooting

### Build failed?
- Check Python version
- Verify dependency compatibility
- Run `uv sync --locked` (or `uv sync --all-groups`)
- Inspect logs

### Coverage too low?

```bash
uv add --dev pytest-cov    # not a dev dependency by default
uv run pytest --cov=my_project --cov-report=html
open htmlcov/index.html
```

### PyPI publish failed?
- Validate API token
- Ensure package name is unique
- Run `uv build` to verify artifacts

### Roll back a version?

```bash
git tag -a v1.0.0-rollback -m "Rollback to 1.0.0"
# Restore previous release from history as needed
```

## Next Steps
- See [Quick Start](quick-start.md)
- Read [Tooling](tools.md)
- Review [Development](development.md)
