# CLAUDE.md

All coding standards, the memory-bank workflow and common commands live in
`AGENTS.md`, shared with Cursor and other agents. Edit rules there, not here.

@AGENTS.md

## Claude Code specifics

### Skills in this repo

Project skills live in `.claude/skills/`:

- **`setup-project`** — one-stop onboarding for a **fresh** project: collect
  name + description, run the config script non-interactively, install deps, set
  up pre-commit, install the external skill pack, initialize the memory bank.
- **`upgrade-project`** — **idempotent** migration for an **existing/old** repo:
  detect current state, migrate `.cursor/cache/` → `memory-bank/`, add missing
  `.claude/` scaffolding, without touching already-configured metadata.
- **`update-memory-bank`** — guided update of `architecture.md` /
  `model-design.md` / `progress.md`.
- **`quality-check`** — run tests, pre-commit, interrogate, and (optionally) tox.
- **`commit`** — stage and author a Conventional Commit.

### External skills

This template recommends installing SongshGeo's skill pack
(<https://github.com/SongshGeo/skills>) via `npx skills@latest add
SongshGeo/skills`. See `.claude/recommended-skills.md` for the recommended set
and how each skill maps to the plan → architect → progress workflow. The
`setup-project` skill installs them for you.
