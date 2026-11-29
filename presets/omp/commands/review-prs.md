# Review PRs

Decide which open pull requests in the current repository are worth merging.
For each worthy one, prepare a rebased worktree and fix only what blocks its
merge. A human reviews the result, pushes, and merges.

Adapted from the `review-prs` command in the oh-my-pi repository
(`github.com/can1357/oh-my-pi`, `.omp/commands/`).

## Arguments

`$ARGUMENTS` (optional): pull request numbers or URLs separated by spaces or
commas; or GitHub search qualifiers (`author:foo`, `label:bug`,
`draft:false`, ...) and/or a time window (`3d`, `2w`, `12h`, or an ISO date).

No arguments: open pull requests created in the last 3 days.

## 1. Resolve the pull requests

- Numbers or URLs: use them as given.
- Otherwise search with the `github` tool. Default:

  ```
  github { op: "search_prs", query: "is:open", since: "3d", limit: 50 }
  ```

  Pass the user's qualifiers verbatim in `query` and add `is:open` unless it is
  already there. A time window goes in `since`. Set `dateField: "updated"` only
  when the user asks for recently touched pull requests.

Print the resolved list before starting subagents, so the user can stop a
wrong scope.

## 2. One parallel `task` subagent per pull request

Give each subagent the number, head branch, base branch, author, the main
checkout's absolute path, and the steps below. Subagents work in isolation;
use `irc` only when a fix on one pull request clearly conflicts with another.

### Read and decide

1. Read `pr://<N>` (includes comments) and `pr://<N>/diff` (changed files).
   The full diff is `pr://<N>/diff/all`; one file is `pr://<N>/diff/<i>`.
2. Check whether the change already landed: search `git log origin/<base>`
   and `github { op: "search_prs", query: "<topic> is:merged" }` for an
   equivalent change.
3. Decide:
   - `slop`: generated noise, broken, off-spec, or a net negative. Give a one
     or two line reason. Do not check it out.
   - `superseded`: already fixed on the base branch or by a newer pull
     request. Point to it. Do not check it out.
   - `worthy`: continue. When unsure, choose `worthy`; the human decides on a
     real branch.

### Check out

Use the `github` tool's `pr_checkout`, not `gh pr checkout`. It creates a
worktree under `~/.omp/wt/` that is wired for a later `pr_push`.

Make dependencies available in the worktree:

- Run the repository's `setup` command (`./scripts/setup` or `just setup`,
  the standard per-checkout command from ADR-0002).
- For Rust, run cargo with `CARGO_TARGET_DIR` set to the main checkout's
  `target` directory so compiled dependencies are reused.
- Never symlink or copy a directory that contains tracked files into the
  worktree. It would hide the pull request's own changes to those files.

### Rebase onto the pull request's base branch

```bash
git fetch origin <base>
git rebase origin/<base>
```

Use the pull request's own base branch, not the default branch: a stacked
pull request targets another pull request's branch.

- Mechanical conflicts (formatting, import order, neighboring edits):
  resolve them and continue.
- Semantic conflicts: `git rebase --abort`, note it in the report, and make
  no commits.

### Review

Review the diff for correctness, security, regressions, breaking-change
impact, and tests on new risky paths. Judge it against the repository's
`AGENTS.md`, the **Readability and module design** section of the shared
instructions, and the ADRs in the `darkmatter/skills` repository under
`docs/adr/`. Skip style nitpicks.

Rate each problem and report only these two levels:

- **P0:** a security exposure, data loss, or something that breaks
  production.
- **P1:** should block the merge: a bug on a main path, missing tests on risky
  logic, scope that should be split, or a clear ADR violation.

If the session's model is from the same family as the agent that wrote the
pull request (check commit trailers and the description), say so in the
report so the human can get a second opinion from a different model.

### Fix merge blockers only

Fix only blockers inside this pull request's diff: a failing build or test,
P0 or P1 bugs the pull request introduced, and edge cases its own goal
requires. Do not rewrite for taste, refactor unrelated code, or grow the
scope. Scope that should be split is reported, not split.

For each fix: follow the patterns already in the code, add or update a test
for any behavior change, run only the affected test files, and run the
repository's formatter on the edited files.

### Commit

One conventional commit per logical fix, on top of the rebased branch:

```bash
git add -A
git commit -m "fix(<scope>): <what and why>

Addresses review of #<N>."
```

Do not amend the author's commits. Do not push, force-push, or merge.

### Report

```
PR #<N>  <title>
Decision:  worthy | slop | superseded
Worktree:  ~/.omp/wt/.../pr-<N>        (or: not checked out)
Rebase:    clean | conflicts resolved | aborted: <reason>
Fixes:     <sha and subject per fix>   (or: none needed)
Findings:  <P0/P1 items still open, with file:line and proposed fix>
Blockers:  <anything the human must decide>
```

## 3. Summarize

After every subagent finishes, print:

```
| PR | Title | Decision | Rebase | Fixes | Blockers |
|----|-------|----------|--------|-------|----------|
```

Then list worktree paths grouped by decision, so the human can `cd`, review,
push with `pr_push`, and merge.

## Rules

MUST:

- Run one parallel subagent per pull request, never a serial loop.
- Skip checkout for `slop` and `superseded`; record the decision only.
- Limit fixes to merge blockers in that pull request's diff.

MUST NOT:

- Push, force-push, merge, approve, comment, request changes, or close on
  GitHub. The human acts on the report.
- Amend or rewrite the author's commits beyond the rebase.
