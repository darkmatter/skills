# Review PRs

Decide which open pull requests in the current repository are worth merging.
For each worthy one, prepare a rebased worktree and fix only what blocks its
merge. A human reviews the result, pushes, and merges.

This command needs an interactive checkout where creating git worktrees under
`~/.omp/wt/` is allowed. If the session's rules forbid touching files outside
the checked-out worktree (as the github-executor's `RULES.md` does), review
statically from `pr://` and do not check anything out.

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

Look up each one (`pr://<N>`) and keep only open pull requests in the current
repository (the `origin` remote). Report anything else as skipped: a number
from another repository's URL means a different pull request here, and a
closed or merged one has nothing to review.

If the set came from a search, print it and wait for the user to confirm
before starting subagents. Explicit numbers or URLs start right away.

## 2. One parallel `task` subagent per pull request

Give each subagent the number, head branch, base branch, author, the author's
association with the repository, the main checkout's absolute path, and the
steps below. Subagents work in isolation; use `irc` only when a fix on one pull
request clearly conflicts with another.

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

### Choose the route

Checking out and running a pull request runs code its author controls, with
this machine's files and credentials. Take the **full route** only when the
author is an owner, member, or collaborator of the repository (GitHub
`author_association` `OWNER`, `MEMBER`, or `COLLABORATOR`). For anyone else
take the **static route**: go straight to Review, then Report with
`Code run: no (author is <association>)`. The static route does no checkout,
rebase, setup, fixes, or commits.

The full route runs the steps below in order: check out, rebase, set up,
review, fix, commit.

### Check out (full route)

Use the `github` tool's `pr_checkout`, not `gh pr checkout`. It creates a
worktree under `~/.omp/wt/` that is wired for a later `pr_push`.

### Rebase onto the pull request's base branch (full route)

Rebase the clean checkout before setup, so setup output cannot block it. Use
the pull request's own base branch, not the default branch: a stacked pull
request targets another pull request's branch. Replay only the pull request's
own commits, so a parent branch that was rewritten since does not bring its
old commits along:

```bash
git fetch origin "refs/heads/<base>:refs/remotes/origin/<base>"
gh api "repos/{owner}/{repo}/pulls/<N>/commits?per_page=100" --paginate --jq '.[].sha' > "$TMPDIR/pr-<N>-commits"
FIRST="$(head -n 1 "$TMPDIR/pr-<N>-commits")"
git rebase --onto "origin/<base>" "${FIRST}^"
```

Run the rebase only when every check below holds. Otherwise skip it and report
which check failed:

- The fetch succeeded. A failed fetch leaves `origin/<base>` stale.
- The commit list was read without error and has fewer than 250 entries (the
  API limit), and its last entry equals the checked-out head
  (`git rev-parse HEAD`).
- The history is linear: `git rev-list --merges "${FIRST}^..HEAD"` prints
  nothing, and `git rev-list --count "${FIRST}^..HEAD"` equals the number of
  listed commits. A rebase would drop merge commits and their resolutions.

Conflicts:

- Mechanical conflicts (formatting, import order, neighboring edits):
  resolve them and continue.
- Semantic conflicts: `git rebase --abort`, note it in the report, and make
  no commits.

### Set up (full route)

- Run the repository's `setup` command (`./scripts/setup` or `just setup`,
  the standard per-checkout command from ADR-0002).
- For Rust, let cargo use the worktree's own `target` directory. Do not point
  it at the main checkout: the pull request's build scripts would write there.
- Never symlink or copy a directory that contains tracked files into the
  worktree. It would hide the pull request's own changes to those files.
- Run `git status --short` after setup. Anything it lists came from setup and
  must stay out of any commit.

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

### Fix merge blockers only (full route)

Fix only blockers inside this pull request's diff: a failing build or test,
P0 or P1 bugs the pull request introduced, and edge cases its own goal
requires. Do not rewrite for taste, refactor unrelated code, or grow the
scope. Scope that should be split is reported, not split. If setup changed a
tracked file that a fix also needs to change, report the blocker instead of
fixing it: the two changes could not be told apart at commit time.

For each fix: follow the patterns already in the code, add or update a test
for any behavior change, run only the affected test files, and run the
repository's formatter on the edited files.

### Commit (full route)

One conventional commit per logical fix, on top of the rebased branch. Stage
only the files that fix changed, by path, and read the full staged diff
first; it must contain nothing else:

```bash
git add <fixed files> <tests>
git diff --cached
git commit -m "fix(<scope>): <what and why>

Addresses review of #<N>."
```

Do not amend the author's commits. Do not push, force-push, or merge.

### Report

```
PR #<N>  <title>
Decision:  worthy | slop | superseded
Code run:  yes | no (author is <association>)
Worktree:  ~/.omp/wt/.../pr-<N>        (or: not checked out)
Rebase:    clean | conflicts resolved | aborted: <reason> | skipped: <reason>
Fixes:     <sha and subject per fix>   (or: none needed)
Findings:  <P0/P1 items still open, with file:line and proposed fix>
Blockers:  <anything the human must decide>
```

## 3. Summarize

After every subagent finishes, print:

```
| PR | Title | Decision | Code run | Rebase | Fixes | Blockers |
|----|-------|----------|----------|--------|-------|----------|
```

Then list worktree paths grouped by decision, so the human can `cd`, review,
push with `pr_push`, and merge.

## Rules

MUST:

- Run one parallel subagent per pull request, never a serial loop.
- Skip checkout for `slop` and `superseded`; record the decision only.
- Take the full route (checkout, rebase, setup, fixes) only for an owner,
  member, or collaborator; everyone else gets the static route.
- Limit fixes to merge blockers in that pull request's diff, staging only the
  files each fix changed.

MUST NOT:

- Push, force-push, merge, approve, comment, request changes, or close on
  GitHub. The human acts on the report.
- Amend or rewrite the author's commits beyond the rebase.
- Review pull requests from another repository or ones that are not open.
