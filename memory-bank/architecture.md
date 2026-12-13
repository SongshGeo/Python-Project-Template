<!--
Purpose:
- Record the project's high-level architecture (modules, boundaries, and key flows) as a quick reference.

Audience:
- Contributors and reviewers who need context before making changes.

Usage:
- Update this file when architectural decisions or major module interactions change.
-->

# Architecture

High-level layout (each path is the source-of-truth):

- `src/<package>/` — application code (src layout; the template ships `src/songshgeo/`,
  renamed to the project's import name by `scripts/configure_project.py`):
  `core/` (core logic) and `api/` (API layer). Hatchling auto-discovers it.
  Both are placeholders to be filled per project.
- `tests/` — pytest suite (`test_*.py`), plus `conftest.py` and `helper.py`.
- `config/` — Hydra config: `config.yaml` composes a platform data-source group
  `ds` (`config/ds/{linux,mac,win}.yaml`, currently comment-only placeholders).
- `scripts/` — maintenance tooling; `configure_project.py` initializes project
  metadata (name/description → pyproject `[project]`, release-please, README,
  CHANGELOG). Runs interactively or via `--name/--description`.
- `docs/` + `zensical.toml` — the project's own docs (a short skeleton),
  built with Zensical by `.github/workflows/docs.yml`. That workflow is
  skipped in the template repository, which publishes `template-site/`
  instead (template-only, removed on setup).
- Packaging: PEP 621 `[project]` in `pyproject.toml`, **hatchling** build
  backend, managed with **uv**. Releases via release-please + PyPI publish.

AI collaboration layer:

- `AGENTS.md` — single source of coding standards and workflow, read by every
  agent. `CLAUDE.md` imports it (`@AGENTS.md`) and adds the Claude skill index.
- `.claude/skills/` — setup-project, upgrade-project, update-memory-bank,
  quality-check, commit. `.claude/recommended-skills.md` lists external skills.
- `memory-bank/` — shared persistent context (this directory), read by both
  Claude Code and Cursor (`.cursor/rules/cursorrules.mdc` only points to
  `AGENTS.md`; it holds no rules of its own).
