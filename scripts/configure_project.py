#!/usr/bin/env python3
"""
Project configuration script with gettext-based internationalization.

This script initializes a Python project by updating pyproject metadata,
README, and CHANGELOG. Prompts are localized
using gettext with English as the default language.

Usage:
    python scripts/configure_project.py

Examples:
    $ python scripts/configure_project.py
    Project name: my-awesome-project
    Project description: An awesome Python project

    # via Makefile
    $ make configure-project
"""

import argparse
import datetime
import gettext
import json
import os
import re
import shutil
import subprocess
from pathlib import Path

import questionary

LOCALE_DIR = Path(__file__).parent / "locales"
DEFAULT_LANG = "en"
SUPPORTED_LANGS = {"en", "zh"}
INITIAL_VERSION = "0.1.0"
TEMPLATE_PACKAGE = "songshgeo"
# Files that describe or promote the template itself. A new project must not
# inherit them, so setup deletes them.
TEMPLATE_ONLY_PATHS = (
    "template-site",
    ".github/workflows/template-site.yml",
    ".github/FUNDING.yml",
)
RELEASE_MANIFEST = ".release-please-manifest.json"


def get_translator() -> gettext.NullTranslations:
    """
    Load a gettext translator based on LANG or LANGUAGE environment variables.

    English is used as the default fallback when translations are unavailable.
    """
    lang_env = os.environ.get("LANGUAGE") or os.environ.get("LANG") or DEFAULT_LANG
    lang_code = lang_env.split(".")[0].split("_")[0]
    language = lang_code if lang_code in SUPPORTED_LANGS else DEFAULT_LANG
    try:
        translator = gettext.translation(
            "messages",
            localedir=LOCALE_DIR,
            languages=[language],
            fallback=True,
        )
    except Exception:
        translator = gettext.NullTranslations()
    return translator


_ = get_translator().gettext

README_TEMPLATE = """
# {title}

{description}

English | [中文](README.zh.md)
"""

README_ZH_TEMPLATE = """
# {title}

{description}

[English](README.md) | 中文
"""


def configure_files(project_name: str, project_description: str) -> None:
    """
    Configure project information in configuration files.

    This function updates the project name and description in the
    ``[project]`` section of pyproject.toml and in zensical.toml (the docs
    site). release-please reads the package name from pyproject.toml, so no
    workflow file needs patching.

    Args:
        project_name: The name of the project to set
        project_description: The description of the project to set

    Example:
        >>> configure_files("my-awesome-project", "An awesome Python project")
        ✓ Updated pyproject.toml
    """
    files_to_update = {
        "pyproject.toml": [
            ('name = "songshgeo"', 'name = "' + project_name + '"'),
            ('description = "Template"', 'description = "' + project_description + '"'),
        ],
        "zensical.toml": [
            ('site_name = "songshgeo"', 'site_name = "' + project_name + '"'),
            (
                'site_description = "Template"',
                'site_description = "' + project_description + '"',
            ),
        ],
    }

    for file_path, replacements in files_to_update.items():
        path = Path(file_path)
        if path.exists():
            content = path.read_text(encoding="utf-8")
            for old, new in replacements:
                content = content.replace(old, new)
            path.write_text(content, encoding="utf-8")
            print(_("✓ Updated {path}").format(path=file_path))
        else:
            print(_("! Warning: file not found {path}").format(path=file_path))


def setup_description_files(title: str, description: str) -> None:
    """
    Setup project description files.

    This function clears the CHANGELOG.md file and replaces README.md and
    README.zh.md with short stubs carrying the provided title and description,
    so none of the template's own introduction is inherited.

    Args:
        title: The project title
        description: The project description

    Example:
        >>> setup_description_files("My Project", "A great project")
        # Creates README.md with template and clears CHANGELOG.md
    """
    Path("CHANGELOG.md").write_text("", encoding="utf-8")
    Path("README.md").write_text(
        README_TEMPLATE.format(title=title, description=description),
        encoding="utf-8",
    )
    Path("README.zh.md").write_text(
        README_ZH_TEMPLATE.format(title=title, description=description),
        encoding="utf-8",
    )


def import_name(project_name: str) -> str:
    """
    Convert a distribution name into the package's import name.

    Runs of ``-``, ``_`` and ``.`` collapse to one underscore and the result is
    lower-cased, which is the directory name hatchling looks for under ``src/``.

    Args:
        project_name: The distribution name, e.g. ``"my-project"``.

    Returns:
        The import name, e.g. ``"my_project"``.
    """
    return re.sub(r"[-_.]+", "_", project_name).lower()


def rename_package(project_name: str) -> None:
    """
    Rename the template package ``src/songshgeo`` to ``src/<import name>``.

    Nothing happens when the names already match, when the template package is
    missing, or when the target directory already exists (it is never
    overwritten).

    Args:
        project_name: The distribution name of the new project.

    Example:
        >>> rename_package("my-project")
        ✓ Renamed src/songshgeo to src/my_project
    """
    target_name = import_name(project_name)
    source = Path("src") / TEMPLATE_PACKAGE
    target = Path("src") / target_name
    if target_name == TEMPLATE_PACKAGE or not source.is_dir():
        return
    if target.exists():
        print(_("! Warning: {path} already exists, not renaming").format(path=target))
        return
    source.rename(target)
    print(_("✓ Renamed {old} to {new}").format(old=source, new=target))


def set_author(name: str, email: str, year: "int | None" = None) -> None:
    """
    Make the new project's author the package author and copyright holder.

    Replaces the ``authors`` entry in pyproject.toml (the email is left out
    when empty) and the ``Copyright (c) <year> <holder>`` line in LICENSE.
    Missing files are skipped.

    Args:
        name: Author name.
        email: Author email; may be empty.
        year: Copyright year; defaults to the current year.

    Example:
        >>> set_author("Ada Lovelace", "ada@example.org")
        ✓ Set the author to Ada Lovelace
    """
    year = year or datetime.date.today().year
    entry = (
        f'{{name = "{name}", email = "{email}"}}' if email else f'{{name = "{name}"}}'
    )

    pyproject_path = Path("pyproject.toml")
    if pyproject_path.exists():
        content = pyproject_path.read_text(encoding="utf-8")
        content = re.sub(
            r"^(authors = \[\s*)\{[^}]*\}",
            lambda m: m.group(1) + entry,
            content,
            count=1,
            flags=re.MULTILINE,
        )
        pyproject_path.write_text(content, encoding="utf-8")

    license_path = Path("LICENSE")
    if license_path.exists():
        content = license_path.read_text(encoding="utf-8")
        content = re.sub(
            r"^Copyright \(c\) .*$",
            f"Copyright (c) {year} {name}",
            content,
            count=1,
            flags=re.MULTILINE,
        )
        license_path.write_text(content, encoding="utf-8")

    print(_("✓ Set the author to {name}").format(name=name))


def remove_template_files() -> None:
    """
    Delete the files that only make sense in the template repository.

    These are the showcase site (``template-site/``), the workflow that
    publishes it, and the template author's ``FUNDING.yml``. Paths that are
    already gone are skipped, so running setup twice is safe.

    Example:
        >>> remove_template_files()
        ✓ Removed template-site
    """
    for name in TEMPLATE_ONLY_PATHS:
        path = Path(name)
        if path.is_dir():
            shutil.rmtree(path)
        elif path.exists():
            path.unlink()
        else:
            continue
        print(_("✓ Removed {path}").format(path=name))


def reset_version(version: str = INITIAL_VERSION) -> None:
    """
    Reset the project version for a freshly created project.

    The template ships with its own release history. A new project starts
    over, so the ``[project]`` version in pyproject.toml and the root entry of
    the release-please manifest are both set to ``version``. Missing files are
    skipped.

    Args:
        version: The version the new project starts from.

    Example:
        >>> reset_version()
        ✓ Reset version to 0.1.0 in pyproject.toml
        ✓ Reset version to 0.1.0 in .release-please-manifest.json
    """
    pyproject_path = Path("pyproject.toml")
    if pyproject_path.exists():
        content = pyproject_path.read_text(encoding="utf-8")
        # The first top-level ``version = "..."`` line is the [project] one.
        content = re.sub(
            r'^version = "[^"]*"',
            f'version = "{version}"',
            content,
            count=1,
            flags=re.MULTILINE,
        )
        pyproject_path.write_text(content, encoding="utf-8")
        print(
            _("✓ Reset version to {version} in {path}").format(
                version=version, path="pyproject.toml"
            )
        )

    manifest_path = Path(RELEASE_MANIFEST)
    if manifest_path.exists():
        manifest_path.write_text(
            json.dumps({".": version}, indent=2) + "\n", encoding="utf-8"
        )
        print(
            _("✓ Reset version to {version} in {path}").format(
                version=version, path=RELEASE_MANIFEST
            )
        )


def git_identity(key: str) -> str:
    """
    Read ``user.<key>`` from git config.

    Args:
        key: ``name`` or ``email``.

    Returns:
        The configured value, or an empty string when git is missing or the
        value is unset.
    """
    try:
        result = subprocess.run(
            ["git", "config", "--get", f"user.{key}"],
            capture_output=True,
            text=True,
            check=False,
        )
    except FileNotFoundError:
        return ""
    return result.stdout.strip()


def parse_args(argv: "list[str] | None" = None) -> argparse.Namespace:
    """
    Parse command-line arguments for the configuration script.

    Args:
        argv: Optional argument list (defaults to ``sys.argv`` when ``None``).

    Returns:
        The parsed namespace with ``name``, ``description``, ``author`` and
        ``email`` attributes.
    """
    parser = argparse.ArgumentParser(
        description=_("Configure project metadata (name, description)."),
    )
    parser.add_argument("--name", default=None, help=_("Project name"))
    parser.add_argument("--description", default=None, help=_("Project description"))
    parser.add_argument(
        "--author", default=None, help=_("Author name (default: git user.name)")
    )
    parser.add_argument(
        "--email", default=None, help=_("Author email (default: git user.email)")
    )
    return parser.parse_args(argv)


def main(argv: "list[str] | None" = None) -> None:
    """
    Main entry point for the project configuration script.

    When ``--name`` and ``--description`` are both supplied the script runs
    non-interactively (used by the ``setup-project`` Claude Code skill and by
    CI); otherwise it falls back to interactive ``questionary`` prompts.

    Flow:
        1. Resolve project name and description (from args or prompts)
        2. Update the [project] section of pyproject.toml
        3. Replace README.md and README.zh.md
        4. Clear CHANGELOG.md
        5. Reset the version to ``INITIAL_VERSION``
        6. Rename ``src/songshgeo`` to ``src/<import name>``
        7. Delete the template-only files (showcase site, FUNDING.yml)
        8. Set the author (``--author``/``--email``, else git config) in
           pyproject.toml and LICENSE

    Example:
        $ python scripts/configure_project.py --name my-project \\
            --description "A sample project"
        ✓ Updated pyproject.toml
        ✨ Project configuration completed!
    """
    args = parse_args(argv)
    print(_("Starting project configuration..."))

    if args.name and args.description:
        project_name = args.name
        project_description = args.description
    else:
        project_name = (
            args.name
            or questionary.text(
                _("Project name:"),
                validate=lambda text: len(text) > 0,
            ).ask()
        )

        project_description = (
            args.description
            or questionary.text(
                _("Project description:"),
                validate=lambda text: len(text) > 0,
            ).ask()
        )

    configure_files(project_name, project_description)
    setup_description_files(project_name, project_description)
    reset_version()
    rename_package(project_name)
    remove_template_files()

    author = args.author or git_identity("name")
    email = args.email if args.email is not None else git_identity("email")
    if author:
        set_author(author, email)
    else:
        print(_("! Set the author in pyproject.toml and LICENSE"))
    print(_("\n✨ Project configuration completed!"))


if __name__ == "__main__":
    main()
