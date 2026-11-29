# Fix issues

Reproduce, then fix, open GitHub issues in the current repository. Each issue
gets its own subagent and its own git worktree, so fixes run in parallel
without touching each other or the main checkout. Nothing is pushed: a human
reviews each branch, pushes it, and opens the pull request.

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

Print the resolved list before starting subagents, so the user can stop a
wrong scope.

## 2. One parallel `task` subagent per issue

Give each subagent the issue number, title, a short body summary, the main
checkout's absolute path, and steps a to g below. Subagents work in isolation;
use `irc` only when two issues clearly touch the same file.

### a. Read

1. Read `issue://<N>`. It includes comments, which often hold the repro or a
   fix hint. For another repository use `issue://<owner>/<repo>/<N>`.
2. Look for an open pull request that already addresses it:
   `github { op: "search_prs", query: "<N> is:open" }`. If a reasonable one
   exists, report `existing-pr` and stop. Do not write a competing fix; it can
   be reviewed with `/review-prs <M>`.

### b. Reproduce on the main checkout

Reproduce before creating a worktree.

1. Read the relevant source. State the suspected failure in one or two
   sentences.
2. Write one focused failing test whose name contains `repro-issue-<N>`, so it
   is easy to find and delete. Put it where the repository keeps tests of that
   kind (for TypeScript, `darkmatter-ts-toolchain` owns test placement).
3. Run only that test, never the whole suite, and confirm it fails for the
   stated reason.

Then branch on the result:

- **Reproduced:** continue to step c.
- **Not reproduced:** delete the test and report `unreproduced` with the
  hypothesis, the evidence that it does not fail, and what would unblock it
  (versions, OS, configuration, a snippet from the reporter). No worktree, no
  commit.
- **Not a bug** (configuration mistake, intended behavior, duplicate): delete
  the test and report `not-a-bug` with an explanation short enough to post on
  the issue.

### c. Create the worktree

Requires a confirmed failing test from step b.

```bash
MAIN="$(git rev-parse --show-toplevel)"
BASE="$(git -C "$MAIN" remote show origin | sed -n 's/.*HEAD branch: //p')"
ENC="$(printf '%s' "$MAIN" | sed 's|[/\\:]|-|g')"
WT="$HOME/.omp/wt/${ENC}/fix-issue-<N>"

git -C "$MAIN" fetch origin "$BASE"
git -C "$MAIN" worktree add -B "fix/issue-<N>" "$WT" "origin/$BASE"
```

Use branch `fix/issue-<N>`, or `fix/issue-<N>-<slug>` when one issue needs
several fixes. The path matches the one omp's `pr_checkout` uses, so fix and
review worktrees sit side by side.

### d. Make dependencies available

A new worktree has no installed dependencies or build outputs.

- Run the repository's `setup` command in the worktree (`./scripts/setup` or
  `just setup`, the standard per-checkout command from ADR-0002). pnpm and bun
  link packages from a shared store, so this is fast.
- For Rust, run cargo with `CARGO_TARGET_DIR="$MAIN/target"` so the worktree
  reuses compiled dependencies. Cargo locks the directory, so parallel builds
  wait for each other instead of corrupting it.
- Never symlink or copy a directory that contains tracked files into the
  worktree. It would hide the worktree's own version of those files.

### e. Fix

1. Move the failing test from the main checkout to the same path in the
   worktree. Move it, do not copy it: the main checkout must end clean.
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

One conventional commit for the fix:

```bash
git add -A
git commit -m "fix(<scope>): <one-line summary>

<root cause and fix in one to three sentences>

Fixes #<N>"
```

Do not push.

### g. Report

```
Issue #<N>  <title>
Status:    fixed | unreproduced | not-a-bug | existing-pr (#<M>) | blocked
Repro:     <test path inside the worktree>       (if any)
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

- Reproduce on the main checkout before creating any worktree.
- Run one parallel subagent per issue, never a serial loop.
- Check for an existing pull request first and stop if one is reasonable.
- Make one conventional commit per fix, with `Fixes #<N>` in the body.
- Leave the main checkout exactly as it was: no leftover repro tests.

MUST NOT:

- Push, open pull requests, or comment on issues.
- Ship stubs, mocks in product code, or placeholder implementations.
- Fix neighboring code smells beyond the reported bug.
- Symlink or copy directories that contain tracked files into a worktree.
