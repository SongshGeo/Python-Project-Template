#!/usr/bin/env python 3.11.0
# @Author  : Shuang (Twist) Song
# @Contact   : SongshGeo@gmail.com
# GitHub   : https://github.com/SongshGeo
# Website: https://cv.songshgeo.com/

"""Tests for the configure_project script."""

import json
from pathlib import Path
from typing import TYPE_CHECKING
from unittest.mock import patch

import pytest

from scripts.configure_project import (
    INITIAL_VERSION,
    TEMPLATE_ONLY_PATHS,
    configure_files,
    get_translator,
    import_name,
    main,
    remove_template_files,
    rename_package,
    reset_version,
    setup_description_files,
)

if TYPE_CHECKING:
    from _pytest.monkeypatch import MonkeyPatch


class TestTranslations:
    """Test the gettext catalogs shipped with the setup script."""

    @pytest.mark.parametrize(
        ("msgid", "expected"),
        [
            ("Project name:", "项目名称:"),
            ("\n✨ Project configuration completed!", "\n✨ 项目配置已完成!"),
        ],
    )
    def test_chinese_catalog_is_loaded(
        self, monkeypatch: "MonkeyPatch", msgid: str, expected: str
    ) -> None:
        """With a Chinese locale the compiled zh catalog translates prompts."""
        monkeypatch.setenv("LANGUAGE", "zh_CN.UTF-8")

        assert get_translator().gettext(msgid) == expected


class TestConfigureFiles:
    """Test configure_files function."""

    @patch("scripts.configure_project.Path.write_text")
    @patch("scripts.configure_project.Path.read_text")
    @patch("scripts.configure_project.Path.exists")
    def test_configure_files_updates_pyproject(
        self, mock_exists, mock_read_text, mock_write_text
    ):
        """Test that configure_files updates pyproject.toml correctly."""
        # Setup
        mock_exists.return_value = True
        mock_read_text.return_value = (
            'name = "old-name"\ndescription = "Old description"'
        )

        # Run
        configure_files("new-project", "New description")

        # Assert - read_text should be called at least once
        assert mock_read_text.call_count >= 1
        # write_text should be called at least once
        assert mock_write_text.call_count >= 1

    @patch("scripts.configure_project.Path.exists")
    @patch("scripts.configure_project.print")
    def test_configure_files_with_missing_file(self, mock_print, mock_exists):
        """Test configure_files handles missing files gracefully."""
        # Setup - file doesn't exist
        mock_exists.return_value = False

        # Run - should not crash
        configure_files("test-project", "Test description")

        # Assert - print should be called to indicate file not found
        mock_print.assert_called()


class TestSetupDescriptionFiles:
    """Test setup_description_files function."""

    def test_writes_both_readmes_and_clears_changelog(
        self, tmp_path: Path, monkeypatch: "MonkeyPatch"
    ) -> None:
        """Both READMEs describe the new project; the changelog is emptied."""
        monkeypatch.chdir(tmp_path)
        (tmp_path / "CHANGELOG.md").write_text("old history", encoding="utf-8")
        (tmp_path / "README.zh.md").write_text("模板介绍", encoding="utf-8")

        setup_description_files("Test Project", "Test Description")

        for readme in ("README.md", "README.zh.md"):
            text = (tmp_path / readme).read_text(encoding="utf-8")
            assert "# Test Project" in text
            assert "Test Description" in text
            assert "模板介绍" not in text
        assert (tmp_path / "CHANGELOG.md").read_text(encoding="utf-8") == ""


class TestConfigureFilesOnDisk:
    """Test configure_files against real files."""

    def test_updates_pyproject_and_zensical(
        self, tmp_path: Path, monkeypatch: "MonkeyPatch"
    ) -> None:
        """Name and description land in pyproject.toml and zensical.toml."""
        monkeypatch.chdir(tmp_path)
        (tmp_path / "pyproject.toml").write_text(
            'name = "songshgeo"\ndescription = "Template"\n', encoding="utf-8"
        )
        (tmp_path / "zensical.toml").write_text(
            'site_name = "songshgeo"\nsite_description = "Template"\n',
            encoding="utf-8",
        )

        configure_files("my-project", "Does things")

        assert (tmp_path / "pyproject.toml").read_text(encoding="utf-8") == (
            'name = "my-project"\ndescription = "Does things"\n'
        )
        assert (tmp_path / "zensical.toml").read_text(encoding="utf-8") == (
            'site_name = "my-project"\nsite_description = "Does things"\n'
        )


class TestRemoveTemplateFiles:
    """Test remove_template_files function."""

    def test_removes_template_only_paths(
        self, tmp_path: Path, monkeypatch: "MonkeyPatch"
    ) -> None:
        """The showcase site, its workflow and FUNDING.yml are deleted."""
        monkeypatch.chdir(tmp_path)
        (tmp_path / "template-site" / "assets").mkdir(parents=True)
        (tmp_path / "template-site" / "index.html").write_text("<!DOCTYPE html>")
        workflows = tmp_path / ".github" / "workflows"
        workflows.mkdir(parents=True)
        (workflows / "template-site.yml").write_text("name: Template site")
        (workflows / "ci.yml").write_text("name: CI")
        (tmp_path / ".github" / "FUNDING.yml").write_text("github: [x]")

        remove_template_files()

        for path in TEMPLATE_ONLY_PATHS:
            assert not (tmp_path / path).exists()
        # Workflows that belong to every project stay.
        assert (workflows / "ci.yml").is_file()

    def test_missing_paths_are_skipped(
        self, tmp_path: Path, monkeypatch: "MonkeyPatch"
    ) -> None:
        """Running it twice, or on an already-clean project, does not fail."""
        monkeypatch.chdir(tmp_path)

        remove_template_files()
        remove_template_files()

        assert list(tmp_path.iterdir()) == []


class TestResetVersion:
    """Test reset_version function."""

    def test_resets_pyproject_and_manifest(
        self, tmp_path: Path, monkeypatch: "MonkeyPatch"
    ) -> None:
        """A fresh project starts at INITIAL_VERSION in both version sources."""
        monkeypatch.chdir(tmp_path)
        (tmp_path / "pyproject.toml").write_text(
            '[project]\nname = "x"\nversion = "1.6.0"\n\n'
            '[tool.other]\nversion = "9.9.9"\n',
            encoding="utf-8",
        )
        (tmp_path / ".release-please-manifest.json").write_text(
            '{".": "1.6.0"}\n', encoding="utf-8"
        )

        reset_version()

        pyproject = (tmp_path / "pyproject.toml").read_text(encoding="utf-8")
        assert f'version = "{INITIAL_VERSION}"' in pyproject
        # Only the [project] version is touched.
        assert 'version = "9.9.9"' in pyproject
        manifest = json.loads(
            (tmp_path / ".release-please-manifest.json").read_text(encoding="utf-8")
        )
        assert manifest == {".": INITIAL_VERSION}

    def test_missing_files_are_skipped(
        self, tmp_path: Path, monkeypatch: "MonkeyPatch"
    ) -> None:
        """Without pyproject or manifest, nothing is created and nothing fails."""
        monkeypatch.chdir(tmp_path)

        reset_version()

        assert list(tmp_path.iterdir()) == []


class TestImportName:
    """Test import_name function."""

    @pytest.mark.parametrize(
        ("project_name", "expected"),
        [
            ("my-project", "my_project"),
            ("My.Cool--Project", "my_cool_project"),
            ("already_ok", "already_ok"),
        ],
    )
    def test_normalizes_distribution_name(
        self, project_name: str, expected: str
    ) -> None:
        """Distribution names map to the import name hatchling looks for."""
        assert import_name(project_name) == expected


class TestRenamePackage:
    """Test rename_package function."""

    def test_moves_template_package(
        self, tmp_path: Path, monkeypatch: "MonkeyPatch"
    ) -> None:
        """src/songshgeo becomes src/<import name>, keeping its contents."""
        monkeypatch.chdir(tmp_path)
        (tmp_path / "src" / "songshgeo" / "core").mkdir(parents=True)
        (tmp_path / "src" / "songshgeo" / "__init__.py").write_text("")

        rename_package("my-project")

        assert not (tmp_path / "src" / "songshgeo").exists()
        assert (tmp_path / "src" / "my_project" / "__init__.py").is_file()
        assert (tmp_path / "src" / "my_project" / "core").is_dir()

    def test_same_name_is_a_no_op(
        self, tmp_path: Path, monkeypatch: "MonkeyPatch"
    ) -> None:
        """Keeping the template name leaves the package where it is."""
        monkeypatch.chdir(tmp_path)
        (tmp_path / "src" / "songshgeo").mkdir(parents=True)

        rename_package("songshgeo")

        assert (tmp_path / "src" / "songshgeo").is_dir()

    def test_existing_target_is_not_overwritten(
        self, tmp_path: Path, monkeypatch: "MonkeyPatch"
    ) -> None:
        """An existing src/<import name> is left untouched."""
        monkeypatch.chdir(tmp_path)
        (tmp_path / "src" / "songshgeo").mkdir(parents=True)
        (tmp_path / "src" / "my_project").mkdir()

        rename_package("my-project")

        assert (tmp_path / "src" / "songshgeo").is_dir()
        assert (tmp_path / "src" / "my_project").is_dir()


class TestMain:
    """Test main function."""

    @patch("scripts.configure_project.remove_template_files")
    @patch("scripts.configure_project.rename_package")
    @patch("scripts.configure_project.reset_version")
    @patch("scripts.configure_project.setup_description_files")
    @patch("scripts.configure_project.configure_files")
    @patch("scripts.configure_project.questionary")
    @patch("scripts.configure_project.print")
    def test_main_function_calls(
        self,
        mock_print,
        mock_questionary,
        mock_configure,
        mock_setup,
        mock_reset,
        mock_rename,
        mock_remove,
    ):
        """Test that main function calls all required functions."""
        # Setup
        mock_questionary.text.return_value.ask.return_value = "test-project"

        # Run - no CLI args -> interactive prompts
        main(argv=[])

        # Assert
        mock_configure.assert_called_once()
        mock_setup.assert_called_once()
        mock_reset.assert_called_once()
        mock_rename.assert_called_once_with("test-project")
        mock_remove.assert_called_once()

    @patch("scripts.configure_project.remove_template_files")
    @patch("scripts.configure_project.rename_package")
    @patch("scripts.configure_project.reset_version")
    @patch("scripts.configure_project.setup_description_files")
    @patch("scripts.configure_project.configure_files")
    @patch("scripts.configure_project.questionary")
    @patch("scripts.configure_project.print")
    def test_main_non_interactive(
        self,
        mock_print,
        mock_questionary,
        mock_configure,
        mock_setup,
        mock_reset,
        mock_rename,
        mock_remove,
    ):
        """Test that --name/--description skip the interactive prompts."""
        # Run - both args supplied -> non-interactive
        main(argv=["--name", "my-project", "--description", "A demo"])

        # Assert - workers called with the passed values, no prompt shown
        mock_configure.assert_called_once_with("my-project", "A demo")
        mock_setup.assert_called_once_with("my-project", "A demo")
        mock_rename.assert_called_once_with("my-project")
        mock_remove.assert_called_once()
        mock_questionary.text.assert_not_called()


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
