# Darkmatter omp preset

Shared [oh-my-pi](https://github.com/can1357/oh-my-pi) (`omp`) configuration for
Darkmatter agents, installed into an omp agent directory (`~/.omp/agent`, or
`$PI_CODING_AGENT_DIR` when set).

## Install

**Desktop:** Home Manager links shared commands alongside personal commands in
`~/.omp/agent/commands` and installs `AGENTS.md`, not the executor settings.
For a manual install, run from the repo root:

```bash
./scripts/install-omp.sh --commands-only
./scripts/install-omp.sh --commands-only --target "$HOME/.omp/profiles/work/agent"  # named profile
```

Both `install-omp.sh` and `sync-omp.sh` default to symlinks. Use `--copy` for
standalone copies or `--dry-run` to preview. Both scripts back up conflicting
regular files and personal command symlinks as `*.bak.<timestamp>` (numbered
if needed). The scripts and Home Manager refuse a symlinked `commands/`
directory. Run `/reload keep` in OMP or restart it after installing.

**Executor:** `./scripts/install-omp.sh --copy` installs the full preset,
including commands, and replaces settings, rules, instructions and skills.
It requires `LITELLM_API_KEY` (default gateway) and `OPENROUTER_API_KEY`
(`slow` role).

## Usage

- `/fleet [project]` lists live peer sessions across folders. The optional filter is literal.
- `/fleet-triage [pid]` looks for blockers or checks the evidence for one session.
- `/fleet-send <pid> <message>` addresses one live main session. Give the literal PID first, from a fresh `/fleet` listing. If the recipient wasn't already established in this conversation, the prompt requires confirmation before sending.

OMP drops empty quoted arguments before expansion and normalizes spacing and
quoting. Use plain text; an empty `""` won't reserve a missing PID slot.
These are model prompts, not access controls. Status can be stale or unknown.
Peer details may enter the current model context and transcript; avoid secrets.
Use Agent Hub (`Alt+A`) for this session's subagents, or `/resume` then `Tab`
to browse saved sessions across projects.

## Contents

| Source | Installed to | Purpose |
|---|---|---|
| `../../docs/AGENTS.md` | `AGENTS.md` | Shared global agent instructions (user-level context) |
| `RULES.md` | `RULES.md` | Always-apply safety rules (destructive-command policy) |
| `commands/*.md` | `commands/` | Native slash commands, installed individually |
| `config.yml` | `config.yml` | Settings: model roles, approval mode, behavior — copied, since omp mutates it |
| `models.yml` | `models.yml` | Model/provider config (darkmatter LiteLLM gateway + OpenRouter) — copied |
| `../../skills` | `skills/` | Shared skill catalog |

Primarily consumed by the **github-executor** container (darkmatter/platform,
epic `platform-uyt`), which runs omp headlessly to service `/bot` commands.
Model roles default to the gateway's `glm-local` alias (hosted_vllm
`glm-5.2-fp8` on our dedicated LiteLLM instance); only the `slow` deep-reasoning
role uses a frontier model (Claude via OpenRouter). Edit `config.yml` to change
them. Do not point roles at `glm-5.2-fp8` directly: omp's discovery fuzzy-merges
gateway ids against the live models.dev catalog, and that id collides with the
fireworks-ai `glm-5p2-fp8` entry, which swaps in an upstream wire id the gateway
rejects (see config.yml comment, diagnosed 2026-07-06).
