#!/usr/bin/env bash
# sync-omp.sh — Sync the Darkmatter omp (oh-my-pi) preset into an agent dir.
#
# Usage: sync-omp.sh [OPTIONS]
#
# Options:
#   --commands-only  Install only the shared slash commands.
#   --link           Symlink source files into target (default).
#   --copy           Copy source files into target instead of symlinking.
#   --target <dir>   Set target directory (default: $PI_CODING_AGENT_DIR
#                    or ~/.omp/agent).
#   --dry-run        Print actions without writing anything.
#   --help, -h       Show this help text.
#
# Backs up conflicting files (including personal command symlinks) as
# <name>.bak.<timestamp>, adding a numeric suffix if needed.
# Full installs copy config.yml and models.yml so omp can mutate them at runtime.
# Never deletes user data.
set -euo pipefail

MODE="link"
COMMANDS_ONLY=0
DRY_RUN=0
TARGET="${PI_CODING_AGENT_DIR:-$HOME/.omp/agent}"

usage() {
  sed -n '1d; /^#/!q; s/^# \{0,1\}//p' "$0"
  exit "$1"
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --commands-only)
      COMMANDS_ONLY=1
      shift
      ;;
    --copy)
      MODE="copy"
      shift
      ;;
    --link)
      MODE="link"
      shift
      ;;
    --dry-run)
      DRY_RUN=1
      shift
      ;;
    --target)
      TARGET="${2-}"
      [[ -z "$TARGET" || "$TARGET" == -* ]] && usage 1
      shift 2
      ;;
    --help | -h) usage 0 ;;
    *) usage 1 ;;
  esac
done

# Check before the full install can replace any other files.
if [[ -L "$TARGET/commands" ]]; then
  printf 'error: refusing to install through a symlink: %s/commands\n' "$TARGET" >&2
  exit 1
fi
if [[ -e "$TARGET/commands" && ! -d "$TARGET/commands" ]]; then
  printf 'error: not a directory: %s/commands\n' "$TARGET" >&2
  exit 1
fi

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BASE="$REPO_ROOT/docs"
OMP="$REPO_ROOT/presets/omp"
SKILLS="$REPO_ROOT/skills"
STAMP="$(date +%Y%m%d%H%M%S)"

run() {
  if [[ "$DRY_RUN" -eq 1 ]]; then
    printf 'dry-run:'
    printf ' %q' "$@"
    printf '\n'
  else
    "$@"
  fi
}

ensure_parent() {
  run mkdir -p "$(dirname "$1")"
}

backup_conflict() {
  local dst="$1" src="$2"
  if [[ ! -e "$dst" && ! -L "$dst" ]]; then
    return 0
  fi
  # Personal command links, even dangling ones, belong in the backup.
  if [[ -L "$dst" && ( "$dst" != "$TARGET/commands/"* || "$dst" -ef "$src" ) ]]; then
    run rm "$dst"
    return 0
  fi
  # Never overwrite an earlier backup: two syncs in the same second share STAMP.
  local bak="$dst.bak.$STAMP" n=1
  while [[ -e "$bak" || -L "$bak" ]]; do
    bak="$dst.bak.$STAMP.$n"
    n=$((n + 1))
  done
  run mv "$dst" "$bak"
}

install_one() {
  local src="$1"
  local dst="$2"
  ensure_parent "$dst"
  backup_conflict "$dst" "$src"
  if [[ "$MODE" == "copy" ]]; then
    run cp -R "$src" "$dst"
  else
    run ln -s "$src" "$dst"
  fi
}

install_mutable() {
  local src="$1"
  local dst="$2"
  ensure_parent "$dst"
  backup_conflict "$dst" "$src"
  run cp -f "$src" "$dst"
}

if [[ "$COMMANDS_ONLY" -eq 0 ]]; then
  install_one "$BASE/AGENTS.md" "$TARGET/AGENTS.md"
  install_one "$OMP/RULES.md" "$TARGET/RULES.md"
  install_mutable "$OMP/config.yml" "$TARGET/config.yml"
  install_mutable "$OMP/models.yml" "$TARGET/models.yml"
  install_one "$SKILLS" "$TARGET/skills"
fi

# Install shared commands one file at a time so personal commands stay available.
for cmd in "$OMP/commands"/*.md; do
  install_one "$cmd" "$TARGET/commands/${cmd##*/}"
done

if [[ "$DRY_RUN" -eq 0 ]]; then
  if [[ "$COMMANDS_ONLY" -eq 1 ]]; then
    printf 'omp commands synced to %s/commands using %s mode\n' "$TARGET" "$MODE"
  else
    printf 'omp preset synced to %s using %s mode\n' "$TARGET" "$MODE"
  fi
fi
