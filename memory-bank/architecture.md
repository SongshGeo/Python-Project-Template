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
- `config/` — Hydra-style placeholders: `config.yaml` composes a platform
  data-source group `ds` (`config/ds/{linux,mac,win}.yaml`, comment-only).
  Nothing loads them yet and `hydra-core` is not a dependency (see #35).
- `scripts/` — maintenance tooling. `configure_project.py` turns a copy of the
  template into a project: name/description → `pyproject.toml` and
  `zensical.toml`; author → `pyproject.toml` and `LICENSE`; both READMEs
  rewritten; CHANGELOG cleared; version reset to 0.1.0; `src/songshgeo` renamed;
  template-only files deleted. Runs interactively or via flags
  (`--name/--description/--author/--email`).
- `docs/` + `zensical.toml` — the project's own docs (a short skeleton),
  built with Zensical by `.github/workflows/docs.yml`. That workflow is
  skipped in the template repository, which publishes `template-site/`
  instead (template-only, removed on setup).
- Packaging: PEP 621 `[project]` in `pyproject.toml`, **hatchling** build
  backend, managed with **uv**. Releases via release-please; PyPI publishing
  is opt-in.

AI collaboration layer:

- `AGENTS.md` — single source of coding standards, workflow and the playbook
  list, read by every agent. `CLAUDE.md` imports it (`@AGENTS.md`) and adds
  only Claude-specific notes.
- `.claude/skills/` — the playbooks themselves (listed in `AGENTS.md`).
  `.claude/recommended-skills.md` lists external skills.
- `memory-bank/` — shared persistent context (this directory), read by both
  Claude Code and Cursor (`.cursor/rules/cursorrules.mdc` only points to
  `AGENTS.md`; it holds no rules of its own).
