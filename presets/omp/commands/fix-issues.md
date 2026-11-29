# Fix issues

Reproduce, then fix, open GitHub issues in the current repository. Each issue
gets its own subagent and its own git worktree, so fixes run in parallel
without touching each other or the main checkout. Nothing is pushed: a human
reviews each branch, pushes it, and opens the pull request.

This command needs an interactive checkout where creating git worktrees under
`~/.omp/wt/` is allowed. If the session's rules forbid touching files outside
the checked-out worktree (as the github-executor's `RULES.md` does), stop after
step b and report `reproduced` with the test instead of creating a worktree.
In that mode, skip the fetch before dispatch and run cargo with its default
target directory inside the checkout.

Adapted from the `fix-issues` command in the oh-my-pi repository
(`github.com/can1357/oh-my-pi`, `.omp/commands/`).

## Arguments

`$ARGUMENTS` (optional): issue numbers or URLs separated by spaces or commas;
or GitHub search qualifiers (`label:bug`, `author:foo`, ...) and/or a time
window (`3d`, `2w`, `12h`, or an ISO date).

No arguments: open issues created in the last 3 days.

## 1. Resolve the issue set

- Numbers or URLs: use them as given.
- Otherwise search with the `github` tool. Default:

  ```
  github { op: "search_issues", query: "is:open", since: "3d", limit: 50 }
  ```

  Pass the user's qualifiers verbatim in `query` and add `is:open` unless it is
  already there. A time window goes in `since`. Set `dateField: "updated"` only
  when the user asks for recently touched issues.

Keep only open issues in the current repository (the `origin` remote). Report
anything else as skipped: an issue number means a different issue in another
repository, so a fix there would land in the wrong place.

If the set came from a search, print it and wait for the user to confirm
before starting subagents. Explicit numbers or URLs start right away.

Before starting subagents, fetch the default branch once and record the
commit every worktree will start from. Parallel fetches into the same ref
can fail each other.

```bash
MAIN="$(git rev-parse --show-toplevel)"
BASE="$(git -C "$MAIN" remote show origin | sed -n 's/.*HEAD branch: //p')"
git -C "$MAIN" fetch origin "refs/heads/$BASE:refs/remotes/origin/$BASE"
BASE_SHA="$(git -C "$MAIN" rev-parse "origin/$BASE")"
ENC="$(printf '%s' "$MAIN" | sed 's|[/\\:]|-|g')"
```

If the fetch fails, stop and report it; no subagents start.

## 2. One parallel `task` subagent per issue

Give each subagent the issue number, title, a short body summary, the main
checkout's absolute path (`MAIN`), `BASE_SHA`, `ENC`, and steps a to g below. Subagents work in isolation;
use `irc` only when two issues clearly touch the same file.

### a. Read

1. Read `issue://<N>`. It includes comments, which often hold the repro or a
   fix hint.
2. Look for an open pull request that already addresses it:
   `github { op: "search_prs", query: "<N> is:open" }`. If a reasonable one
   exists, report `existing-pr` with its URL and stop. Do not write a
   competing fix.

### b. Reproduce on the main checkout

Reproduce before creating a worktree.

1. Read the relevant source. State the suspected failure in one or two
   sentences.
2. Write one focused failing test in a **new file** whose name contains
   `repro-issue-<N>` (for example `repro-issue-<N>.test.ts`,
   `repro_issue_<N>_test.go`, or `tests/repro_issue_<N>.rs`). Put it where the
   repository keeps tests of that kind (for TypeScript, `darkmatter-ts-toolchain`
   owns test placement). Never edit an existing file on the main checkout:
   other subagents and the user share it, and this task may only remove what
   it created.
3. Run only that test, never the whole suite, and confirm it fails for the
   stated reason.

Then branch on the result:

- **Reproduced:** continue to step c.
- **Not reproduced:** report `unreproduced` with the hypothesis, the evidence
  that it does not fail, and what would unblock it (versions, OS,
  configuration, a snippet from the reporter). No worktree, no commit.
- **Not a bug** (configuration mistake, intended behavior, duplicate): report
  `not-a-bug` with an explanation short enough to post on the issue.

On every exit from this point on, including a failed setup, delete the repro
file this task created on the main checkout, and nothing else. Whenever the
repro will not end up committed in a worktree (`reproduced`, `unreproduced`,
`not-a-bug`, or any `blocked`), first copy its original path, full contents,
the exact command that ran it, and the failure output into the report, so a
person can recreate it.

### c. Create the worktree

Requires a confirmed failing test from step b.

```bash
WT="$HOME/.omp/wt/${ENC}/fix-issue-<N>"
git -C "$MAIN" worktree add -b "fix/issue-<N>" "$WT" "$BASE_SHA"
```

`-b` refuses to reuse a branch name. If `fix/issue-<N>` or the worktree path
already exists, an earlier run may hold an unpublished fix: report `blocked`
with the existing branch and path, and do not reset or delete either. Use
`fix/issue-<N>-<slug>` when one issue needs several fixes. The path matches
the one omp's `pr_checkout` uses, so fix and review worktrees sit side by
side.

### d. Make dependencies available

A new worktree has no installed dependencies or build outputs.

- Run the repository's `setup` command in the worktree (`./scripts/setup` or
  `just setup`, the standard per-checkout command from ADR-0002). pnpm and bun
  link packages from a shared store, so this is fast.
- For Rust, run every cargo command in this workflow, including the repro on
  the main checkout, with `CARGO_TARGET_DIR="$HOME/.cache/omp/cargo-target/${ENC}"`
  (except in the checkout-only mode described at the top).
  Worktrees then share compiled dependencies, and the main checkout's own
  `target` directory is left alone. Cargo locks the directory, so parallel
  builds wait for each other instead of corrupting it.
- Never symlink or copy a directory that contains tracked files into the
  worktree. It would hide the worktree's own version of those files.
- Run `git status --short` after setup. Anything it lists came from setup,
  not from the fix, and must stay out of the commit. If setup changed a
  tracked file that the fix also needs to change, report `blocked`: the two
  changes could not be told apart at commit time.

### e. Fix

1. Check that nothing, not even a dangling symlink, exists at the repro's
   path in the worktree: both `test -e "$WT/<path>"` and
   `test -L "$WT/<path>"` must fail. If the path is taken, because the base
   branch tracks it or setup generated it, report `blocked` and change
   nothing. Otherwise copy the repro there, and delete it from the main
   checkout only after the copy succeeded.
2. Confirm it still fails in the worktree.
3. Fix the root cause, not the symptom. Follow the repository's `AGENTS.md`
   and the **Readability and module design** section of the shared
   instructions. No stubs, no mocks in product code, no `TODO: implement`
   placeholders.
4. Re-run the test until it passes. Keep it as the regression test, renamed if
   the repository's naming convention requires.
5. If the fix changes a real contract, update the neighboring tests. Run only
   the affected test files; CI runs the full gate on the pull request.
6. Run the repository's formatter on every edited file.

If the shared three-attempt limit for fixes is reached, discard the worktree's
uncommitted changes and report `blocked` with what was tried.

### f. Commit

Stage only the files the fix and its regression test changed, by path, and
read the full staged diff before committing; it must contain nothing else:

```bash
git add <fixed files> <regression test>
git diff --cached
git commit -m "fix(<scope>): <one-line summary>

<root cause and fix in one to three sentences>

Fixes #<N>"
```

One conventional commit per fix. Do not push.

### g. Report

```
Issue #<N>  <title>
Status:    fixed | reproduced | unreproduced | not-a-bug | existing-pr (<url>) | blocked
Repro:     <test path in the worktree, or its original path, contents, command, and failure output when it was not kept>
Worktree:  ~/.omp/wt/.../fix-issue-<N>           (if created)
Branch:    fix/issue-<N>                         (if created)
Commits:   <sha and subject>                     (if any)
Notes:     <root cause in one sentence, or what information is missing>
```

## 3. Summarize

After every subagent finishes, print:

```
| # | Title | Status | Branch / Notes |
|---|-------|--------|----------------|
```

Then list worktree paths grouped by status, `fixed` first, so the human can
`cd`, review, push, and open the pull requests. After a branch merges, remove
its worktree with `git worktree remove <path>`.

## Rules

MUST:

- Reproduce on the main checkout, in a new file, before creating any worktree.
- Run one parallel subagent per issue, never a serial loop.
- Check for an existing pull request first and stop if one is reasonable.
- Make one conventional commit per fix, with `Fixes #<N>` in the body, staging
  only the fix and its test.
- Leave the main checkout exactly as it was: remove only the files this task
  created.

MUST NOT:

- Push, open pull requests, or comment on issues.
- Reset, delete, or reuse an existing branch or worktree.
- Ship stubs, mocks in product code, or placeholder implementations.
- Fix neighboring code smells beyond the reported bug.
- Symlink or copy directories that contain tracked files into a worktree.
