#!/usr/bin/env python3
"""Exercise both omp installers offline: python3 scripts/test_sync_omp.py."""

from __future__ import annotations

import os
import subprocess
import tempfile
import unittest
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
PRESET = REPO_ROOT / "presets" / "omp"
COMMANDS = ("fleet.md", "fleet-triage.md", "fleet-send.md")


class OmpInstallerTests(unittest.TestCase):
    def setUp(self) -> None:
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.home = Path(tmp.name)
        self.target = self.home / "custom agent"
        self.commands = self.target / "commands"

    def run_cli(self, script: str, *args: str) -> subprocess.CompletedProcess[str]:
        return subprocess.run(
            ["bash", REPO_ROOT / "scripts" / script, "--target", self.target, *args],
            cwd=self.home,
            env={"HOME": str(self.home), "PATH": os.environ["PATH"]},
            capture_output=True,
            text=True,
        )

    def assert_commands(self, *, linked: bool) -> None:
        self.assertFalse(self.commands.is_symlink())
        for name in COMMANDS:
            source = PRESET / "commands" / name
            installed = self.commands / name
            self.assertEqual(installed.is_symlink(), linked, name)
            if linked:
                self.assertTrue(installed.samefile(source), name)
            else:
                self.assertEqual(installed.read_bytes(), source.read_bytes(), name)

    def test_commands_only_links_without_replacing_local_settings_or_commands(self) -> None:
        self.commands.mkdir(parents=True)
        (self.target / "skills").mkdir()
        local_files = (
            "AGENTS.md",
            "RULES.md",
            "config.yml",
            "models.yml",
            "skills/local.md",
            "commands/local.md",
        )
        for name in local_files:
            (self.target / name).write_text(f"local {name}", encoding="utf-8")

        result = self.run_cli("sync-omp.sh", "--commands-only", "--link")

        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assert_commands(linked=True)
        for name in local_files:
            contents = (self.target / name).read_text(encoding="utf-8")
            self.assertEqual(contents, f"local {name}")
        self.assertEqual(list(self.target.rglob("*.bak.*")), [])

    def test_wrapper_copies_commands_only_and_backs_up_conflict(self) -> None:
        self.commands.mkdir(parents=True)
        (self.commands / "fleet.md").write_bytes(b"my fleet command")

        result = self.run_cli("install-omp.sh", "--copy", "--commands-only")

        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assert_commands(linked=False)
        self.assertEqual(list(self.target.iterdir()), [self.commands])
        backups = list(self.commands.glob("fleet.md.bak.*"))
        self.assertEqual([file.read_bytes() for file in backups], [b"my fleet command"])

    def test_personal_symlinks_are_backed_up_without_writing_through_them(self) -> None:
        self.commands.mkdir(parents=True)
        personal = self.target / "personal.md"
        personal.write_bytes(b"my own command")
        missing = self.target / "missing.md"
        links = {"fleet.md": "../personal.md", "fleet-triage.md": "../missing.md"}

        # Recreate the conflicts immediately: even same-second backups must survive.
        for count, mode in enumerate(("--copy", "--link"), start=1):
            for name, destination in links.items():
                command = self.commands / name
                command.unlink(missing_ok=True)
                command.symlink_to(destination)

            result = self.run_cli("sync-omp.sh", "--commands-only", mode)

            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            self.assert_commands(linked=mode == "--link")
            self.assertEqual(personal.read_bytes(), b"my own command")
            self.assertFalse(missing.exists())
            for name, destination in links.items():
                backups = self.commands.glob(f"{name}.bak.*")
                self.assertEqual([p.readlink() for p in backups], [Path(destination)] * count)

    def test_relinking_managed_commands_does_not_create_backups(self) -> None:
        for _ in range(2):
            result = self.run_cli("sync-omp.sh", "--commands-only", "--link")
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            self.assert_commands(linked=True)
        self.assertEqual(list(self.commands.glob("*.bak.*")), [])

    def test_dry_run_plans_commands_without_creating_target(self) -> None:
        result = self.run_cli("install-omp.sh", "--commands-only", "--dry-run")

        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        for name in COMMANDS:
            self.assertIn(name, result.stdout)
        self.assertEqual(list(self.home.iterdir()), [])

    def test_rejects_symlinked_commands_directory_without_writing_through_it(self) -> None:
        external = self.home / "shared"
        external.mkdir()
        self.target.mkdir()
        self.commands.symlink_to(external, target_is_directory=True)

        result = self.run_cli("sync-omp.sh", "--commands-only", "--copy")

        self.assertNotEqual(result.returncode, 0)
        self.assertIn("commands", result.stderr)
        self.assertEqual(self.commands.readlink(), external)
        self.assertEqual(list(external.iterdir()), [])

    def test_full_preset_installs_commands_alongside_settings(self) -> None:
        result = self.run_cli("install-omp.sh")

        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assert_commands(linked=True)
        self.assertEqual(
            (self.target / "config.yml").read_bytes(), (PRESET / "config.yml").read_bytes()
        )
        self.assertTrue((self.target / "skills").samefile(REPO_ROOT / "skills"))


if __name__ == "__main__":
    unittest.main()
