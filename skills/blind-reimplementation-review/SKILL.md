---
name: blind-reimplementation-review
description: "Opt-in post-implementation review workflow: write an implementation-blind brief of the observable behavior without showing your code, have an independent agent reimplement it from the pre-change baseline in an isolated workspace, and compare both implementations to surface bugs, missed edge cases, spec ambiguities, and simpler designs. Run only when explicitly requested (by name or by asking for a blind/clean-room reimplementation comparison); do not auto-trigger on routine code reviews."
---

# Blind reimplementation review

Start from one contract and two independent implementations. The author has already built A;
agent B sees the requirements and pre-change code, not A. Removing that source of anchoring
bias helps surface unstated assumptions, gaps in the specification, accidental complexity,
and missed edge cases. Run this comparison only when the user explicitly opts in.

## When to use

- The user invokes `/blind-reimplementation-review`, names the skill, or explicitly asks to
  validate an implementation by comparing it with a blind or clean-room reimplementation.
- Choose a self-contained change with a clear public contract, typically 1–8 core files:
  an algorithm, parser, state machine, API handler, CLI command, or query/persistence rule.
  Concurrency, retry, cleanup, and tricky bug fixes fit if their effects can be observed locally.

## When NOT to use

- A routine code or PR review calls for independent diff review. For live oversight or a
  second opinion while work is in flight, use `advisor`.
- Skip trivial, mechanical, cosmetic, or purely visual edits. When the user wants UI alternatives
  to compare, `shadcn-registry-first` owns registry component sourcing and comparison, and
  `run-ui-registry-variations` is its explicitly invoked three-variation workflow.
- Decline repo-wide migrations or epics; offer to scope one independently testable behavior.
  Decline changes that cannot be verified without mutating a live external system.
- Route cleanup to `codebase-cleanup`, test-necessity decisions to `when-to-write-tests`,
  and questions about done criteria to `definition-of-done`.

## Relationship to mandatory code review

This complements, **never replaces**, mandatory independent diff review under the shared
`AGENTS.md`. B never audits A’s actual lines or the edits made during synthesis. A requirement
that the author overlooked when building A may also be missing from the brief; agreement
between A and B is not proof that either fulfills the request.

Run the blind comparison → selectively adopt fixes and re-verify A → get independent diff
review of the final patch. Report the comparison and the final review separately in
**Completion evidence**; `definition-of-done` owns the completion criteria.

## Workflow

### 1. Gate scope and pin `BASE_REF`

Confirm the behavior under review, that A exists, and that its own checks pass on the
state you will compare. Record exact commands and outcomes. Record `git status --short`
so that pre-existing edits, including untracked files, are not mistaken for review output.

- If A consists entirely of uncommitted edits, set `BASE_REF="$(git rev-parse HEAD)"`.
- For a branch, use `git merge-base <base-branch> HEAD` or the commit immediately preceding
  the first in-scope change. Pin the resulting commit hash, not a moving branch name.
- Check the selected tree predates **all** of A. Identify A’s in-scope committed, staged,
  unstaged, and new files without stashing, resetting, or modifying unrelated edits.
  Stop if there is no reproducible pre-change Git baseline, including in a non-Git directory.

### 2. Create an isolated pre-change workspace

From the repo root, export `BASE_REF` and use a `TMPDIR` **outside** the repo. Run the block
as one Bash script. The default archive contains no author refs. For a large tree, required
submodules, or a Nix flake needing history/caches, export `USE_WORKTREE=1` to use the fallback.

```bash
set -euo pipefail
: "${BASE_REF:?}"
TMP_DIR="$(mktemp -d "${TMPDIR:-/tmp}/blind-reimpl-XXXXXX")"
[ -d "$TMP_DIR" ]
printf 'Allocated %s (use phase 6 if setup is interrupted)\n' "$TMP_DIR" >&2
if [[ ${USE_WORKTREE:-0} == 1 ]]; then
  git worktree add --detach "$TMP_DIR" "$BASE_REF"
else
  git archive "$BASE_REF" | tar -x -C "$TMP_DIR"
  git -C "$TMP_DIR" init -q -b baseline
  git -C "$TMP_DIR" add -A -f
  git -C "$TMP_DIR" -c user.name=baseline -c user.email=baseline@localhost \
    -c commit.gpgsign=false commit -q --no-verify -m "baseline"
fi
B_BASE="$(git -C "$TMP_DIR" rev-parse HEAD)"
printf 'TMP_DIR=%s\nB_BASE=%s\n' "$TMP_DIR" "$B_BASE"
```

Reuse the **literal** printed `TMP_DIR` and `B_BASE` in phases 4–6. On setup failure, run phase 6;
if no worktree was registered, remove the allocated directory directly. Before dispatch, run a
quick baseline smoke check in `$TMP_DIR` when feasible (e.g., build the unchanged target).
Fix local bootstrap issues, or clean up and retry in worktree mode with submodules at their
baseline pins. After the check, `git -C "$TMP_DIR" status --short` must print nothing. If it
lists tracked changes or non-ignored new files, undo only the smoke check’s changes or recreate
B’s workspace from the baseline. Confirm the status is empty before dispatching B.
A worktree shares Git metadata; include this rule verbatim in B’s prompt:

> Do not run `git log --all`, `git branch`, `git reflog`, `git stash`, or `git worktree list`.
> Do not inspect other refs, Git objects outside the baseline, worktrees, or any files
> outside your assigned directory. Do not look up other implementations or remote diffs.

Root both B’s working directory **and default tool scope** in `$TMP_DIR`; give it no inherited
chat, scratch files, or access to A. Confine writes and side effects there. No pushes, PRs,
deploys, remote mutations, or secret exposure. Never roleplay blindness in the author’s session.

### 3. Write the implementation-blind brief

Use the request and `BASE_REF`, not A’s patch, as sources. Give B the goal, the public
contract, and baseline touchpoints. Include caller-mandated public names and binding
performance/Big-O, security, or ADR constraints. Reuse existing requirements expressed
as Gherkin `Given/When/Then` scenarios verbatim. State what is unspecified rather than
turning A’s choice into an acceptance criterion.

Exclude A’s code, diffs, pseudocode, line numbers, debugging history, and new internal
file, helper, type, or variable names. Do not prescribe an unrequested algorithm or structure.

**Blind Brief Template** — fill the fields; send only the completed brief to B.

```text
Goal (1–3 sentences):
  What should a caller be able to do, and why?
Public contract:
  Entry points, caller-required names, input/output types and values:
  Errors, invariants and ordering guarantees:
  Observable side effects, cancellation and cleanup:
Pre-change touchpoints:
  Existing baseline paths or APIs a caller uses:
  Binding performance/Big-O, security and ADR constraints:
Acceptance criteria:
  Given ... / When ... / Then ... (verbatim existing scenarios first)
  Boundary or failure cases with externally visible outcomes:
  Unspecified behavior or questions:
Verification:
  Exact local commands, fixtures and expected results:
Workspace rules:
  Work only in <assigned directory>; leave changes there uncommitted.
  No outside reads, history hunting, remote mutations or secrets.
  Include the worktree-specific prohibition above if using that fallback.
Return: changed/added files, commands and results, design choices,
  assumptions and ambiguities. Distinguish failures from checks not run.
```

**Good vs. Leaky Brief** — the good column assumes the behavior is required.

| Good: observable requirement | Leaky: how A did it |
| --- | --- |
| Duplicate IDs appear once, in input order. | Use a `seenIds` set before appending. |
| Invalid input exits 2 without writing output. | Reuse A’s new `parseOrFail` helper. |
| Cancellation leaves no temporary file. | Copy the `finally` block from line 48. |
| Two concurrent claims yield one winner. | I tried locks first; use the update query I settled on. |

**Pre-dispatch Leakage Check** (mandatory): Could a stranger who saw only the user's request
and the `BASE_REF` codebase have written every sentence? Remove or rewrite anything that
fails before dispatch. Do not send A’s new tests as a shortcut for describing the contract.

### 4. Delegate the independent build

Verify the fresh agent’s working directory and default tool scope **before** sending the brief.
If a subagent inherits A’s directory and cannot be re-rooted or sandboxed, it is not isolated.
Use a fresh headless CLI rooted and confined to `$TMP_DIR`; a different model is optional.
If neither route works, stop and hand the user the brief, `$TMP_DIR`, and cleanup instructions
for a separate fresh session. Pause for the result; clean up if the handoff is declined or aborted.

Collect B’s changed/added files, exact verification commands and results, brief design
rationale, assumptions, and ambiguities. Fix pure bootstrap failures (dependencies or workspace
setup) without changing the brief. Allow at most **one** requirements-only clarification and
retry, with zero code hints. If B is partial or checks fail, mark B **unverified** and compare
what exists for insights; do not count a plausible explanation as a passing check.

### 5. Compare, triage, and selectively adopt

Before comparing, audit B’s transcript or tool log for reads outside `$TMP_DIR` in either mode
and, in worktree mode only, the forbidden Git commands from phase 2. Discard B on any hit; if no log is available, do not
claim a blind comparison. For A, use `git diff "$BASE_REF"` plus in-scope untracked files.
For B, use `git -C "$TMP_DIR" diff "$B_BASE"` (committed, staged, and unstaged changes) plus
files listed by `git -C "$TMP_DIR" ls-files --others --exclude-standard`. Compare five dimensions:

1. **Behavior:** Find an input, event sequence, or failure path that distinguishes A and B.
2. **Specification:** Check the original request and baseline. A requirement missing from
   the brief is an omission; two interpretations consistent with the sources are an ambiguity.
3. **Structure:** Compare simplicity and module shape under **Readability and module design**,
   and reuse of existing libraries or repo code under **Defaults**, both in the shared instructions.
4. **Coverage:** Identify unexercised public guarantees; use `when-to-write-tests` to decide what to keep.
5. **Cross-testing:** Where public interfaces match, run A’s public-contract tests against B
   and B’s against A in disposable copies. Record results or why a direction is inapplicable.
   A test encoding a private design choice is not evidence against the other implementation.

Classify each substantive divergence: `BUG` (violates the contract), `MISSING_EDGE` (missed
boundary or failure case), `SIMPLER_DESIGN` (same guarantees with less complexity),
`SPEC_AMBIGUITY` (requirements do not choose an outcome), or `NEUTRAL` (equivalent choices).
Name the evidence and decision for each. Ask the user about unresolved ambiguities; do not
silently let A, B, or a failing test decide policy. Adopt only justified fixes in A, never B
wholesale. Avoid `NEUTRAL` churn; unrelated debt belongs with `codebase-cleanup`. After any
adoption, rerun A’s verification on the final state and record fresh results.

**Synthesis Report Template**

```text
Scope and BASE_REF:
Isolation method:
Brief summary:
A verification / B verification (commands, results, limits):
Category | Area | Original (A) | Reimplementation (B) | Decision
Adopted changes and fresh checks:
Unresolved SPEC_AMBIGUITY items / questions:
Cleanup confirmation:
```

### 6. Clean up the isolated workspace

After capturing the evidence, remove any cross-test copies and the allocated `$TMP_DIR` on
success, error, or abort. Confirm the path is the private temp directory created for this run.
For an archive, run `rm -rf "$TMP_DIR"`. For a worktree, run
`git worktree remove --force "$TMP_DIR"` followed by `git worktree prune`.
From A’s repo, compare `git status --short` with the starting status: no temporary artifacts,
unrelated edits preserved, only intended fixes added. Record cleanup or its exact failure.

## Failure modes & stop conditions

- **No isolated agent:** if the client cannot isolate B’s context, directory, and tool scope,
  use the headless or manual route in phase 4; never simulate B.
- **Broken or uncertain baseline:** stop; establish the exact runnable pre-change tree first.
- **Leakage mid-run or in the pre-comparison log audit:** discard B and its workspace. Restart
  only with a clean brief, fresh baseline workspace, and new context; otherwise report the leak.
- **Unverified A:** stop before dispatch. Verify A on the state under review or report which
  check is failing or missing. A second implementation cannot substitute for that evidence.
