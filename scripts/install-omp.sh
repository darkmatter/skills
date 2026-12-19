#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TARGET="${PI_CODING_AGENT_DIR:-$HOME/.omp/agent}"
COMMANDS_ONLY=0

args=("$@")
idx=0
while [[ "$idx" -lt "${#args[@]}" ]]; do
  case "${args[$idx]}" in
    --target)
      idx=$((idx + 1))
      TARGET="${args[$idx]-}"
      [[ -z "$TARGET" ]] && { printf 'error: --target requires a value\n' >&2; exit 1; }
      ;;
    --commands-only)
      COMMANDS_ONLY=1
      ;;
    --dry-run | --help | -h)
      exec bash "$REPO_ROOT/scripts/sync-omp.sh" "$@"
      ;;
  esac
  idx=$((idx + 1))
done

bash "$REPO_ROOT/scripts/sync-omp.sh" "$@"

printf '\nRun /reload keep in omp or restart it to pick up the commands.\n'
if [[ "$COMMANDS_ONLY" -eq 1 ]]; then
  exit 0
fi

cat <<MSG

Next steps:
  1. Ensure OPENROUTER_API_KEY is set in the environment.
  2. Run: omp config list   # verify the preset's settings loaded
  3. Adjust model roles in $TARGET/config.yml if needed.

Uninstall guidance:
  Remove the symlinks/files created in $TARGET, or restore any *.bak.<timestamp>
  backups created by the sync script. The installer never deletes the cloned repo.
MSG
