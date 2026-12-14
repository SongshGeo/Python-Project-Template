---
name: setup-project
description: Bootstrap a freshly cloned copy of this Python template into a working project — set the project name/description, install dependencies, wire pre-commit, install the recommended external skills, and initialize the memory bank. Use right after applying or cloning the template, or whenever pyproject.toml still shows the placeholder name "songshgeo".
---

# setup-project

Guided, one-stop initialization for a **new** project created from this template.
Run the steps in order, confirming with the user where noted. If a step's tool is
missing, stop and tell the user how to install it rather than guessing.

## 1. Gather metadata

Ask the user (conversationally) for:
- **Project name** — used as the package/distribution name.
- **Project description** — one short sentence.

Do not proceed until both are non-empty.

## 2. Configure project files (non-interactive)

Run the config script with the collected values:

```bash
uv run python scripts/configure_project.py --name "<name>" --description "<description>"
```

This updates `[project]` in `pyproject.toml` and the site name in
`zensical.toml`, rewrites `README.md` and `README.zh.md`, clears
`CHANGELOG.md`, resets the version to `0.1.0` in `pyproject.toml` and
`.release-please-manifest.json`, renames `src/songshgeo/` to
`src/<import_name>/` (e.g. `my-project` → `src/my_project/`), and deletes the
template-only files: the showcase site `template-site/`, its workflow, and
`.github/FUNDING.yml`. It also sets the author in `pyproject.toml` and the
`LICENSE` copyright line from `git config user.name/user.email`; pass
`--author "<name>" --email "<email>"` to override. release-please takes the
package name from `pyproject.toml`.

## 3. Offer to reset git history

Ask whether the user wants a clean history for their new project. A repository
made with GitHub's "Use this template" already has one, so this is mainly for a
plain `git clone`. Only if they say yes:

```bash
rm -rf .git && git init && git add -A && git commit -m "chore: initial commit from template"
```

Never reset history without explicit confirmation. Do this before step 5:
resetting deletes `.git/hooks`, including the pre-commit hook.

## 4. Install dependencies

```bash
uv sync --all-groups
```

uv is required — if it is missing, point the user at
`curl -LsSf https://astral.sh/uv/install.sh | sh`. (Do not use `make setup`
here: it runs the configuration wizard again, which step 2 already did.)

## 5. Set up pre-commit

```bash
uv run pre-commit install
uv run pre-commit run --all-files
```

Report any hook failures; offer to fix them.

## 6. Install the recommended external skills

```bash
npx skills@latest add SongshGeo/skills
```

The CLI is interactive: tell the user to select the recommended set documented in
`.claude/recommended-skills.md` (grill-me, grilling, to-prd, to-issues, tdd,
diagnosing-bugs, prototype, domain-modeling, codebase-design,
improve-codebase-architecture, code-review, handoff) and to enable them for
Claude Code. This is optional — the user can skip it.

## 7. Initialize the memory bank

Using the project's stated vision, draft initial content for:
- `memory-bank/architecture.md` — intended module layout and boundaries.
- `memory-bank/model-design.md` — the core entities/data shapes, if known.

Set `memory-bank/progress.md` to a short "project initialized" note with the
immediate next steps. Keep `tech-stack.md` (already populated) accurate.

## 8. Verify

```bash
make test
```

Summarize what was configured and point the user at `AGENTS.md` / `CLAUDE.md` and the
memory-bank workflow for ongoing collaboration.
