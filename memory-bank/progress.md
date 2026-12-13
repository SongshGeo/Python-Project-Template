<!--
Purpose:
- Track current implementation progress, open questions, and next steps during active development.

Audience:
- Any contributor (or coding agent) coordinating ongoing work.

Usage:
- Keep entries brief and actionable; remove outdated notes once resolved.
-->
# progress

## Done

- Claude Code workflow: `.claude/` (skills + settings + recommended-skills) and
  a top-level `memory-bank/` shared by all agents. Agent rules live in
  `AGENTS.md`; `CLAUDE.md` imports it, `.cursor/rules` only points to it.
- uv-only: hatchling build, PEP 735 `[dependency-groups]` (`dev`, `docs`),
  committed `uv.lock`, no runtime deps. tox runs through tox-uv.
- src layout: code in `src/songshgeo/`; `configure_project.py` renames it to the
  project's import name, resets the version to 0.1.0 and ships compiled zh/en
  gettext catalogs.
- Lint is Ruff only (plus nbstripout, interrogate, mypy) via pre-commit.
- CI: `ci.yml` (pre-commit + pytest 3.10–3.13), `docs.yml` (Pages, en + zh),
  `release-please.yml` (action v5, manifest mode; PyPI publish opt-in via the
  `PUBLISH_TO_PYPI` repo variable).

## Open / next

- Remote has an orphan `v2.0.0` tag (2024, on no branch, no GitHub release).
  Delete it before any breaking-change release, or release-please's v2.0.0 tag
  will collide.
- Consider ty (Astral) to replace mypy once it is stable for the project.
- `src/songshgeo/core` and `api` are still empty scaffolds.
