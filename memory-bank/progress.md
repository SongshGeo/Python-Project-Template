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
- Docs split in two: `template-site/` is a build-free bilingual tour of the
  template (transit-map design, content in `template-site/assets/content.js`),
  published only in the template repo by `template-site.yml`; `docs/` is the
  project's own Zensical skeleton. Setup deletes all template-only paths
  (`TEMPLATE_ONLY_PATHS` in `configure_project.py`) and rewrites both READMEs.
- CI: `ci.yml` (pre-commit + pytest 3.10–3.13), `docs.yml` (Zensical → Pages,
  skipped in the template repo),
  `release-please.yml` (action v5, manifest mode; PyPI publish opt-in via the
  `PUBLISH_TO_PYPI` repo variable).

## Open / next

- Remote has an orphan `v2.0.0` tag (2024, on no branch, no GitHub release).
  Delete it before any breaking-change release, or release-please's v2.0.0 tag
  will collide.
- Consider ty (Astral) to replace mypy once it is stable for the project.
- Python 3.10 reached end of life in Oct 2026; consider requires-python >= 3.11
  (also Zensical's floor) and adding 3.14 to the CI/tox matrix.
- When a station/file changes, update `template-site/assets/content.js` too —
  the tour describes paths and commands literally.
- `.claude/settings.json` still allows `Bash(mkdocs:*)`; swap it for
  `Bash(zensical:*)` by hand (agents should not edit their own permissions).
- `src/songshgeo/core` and `api` are still empty scaffolds.
