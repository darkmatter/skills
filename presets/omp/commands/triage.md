# Triage

Label new GitHub issues in the current repository that are missing labels.
Use only labels the repository already has: never create, rename, or remove
labels, and never comment on, close, or assign issues.

Adapted from the `triage` command in the oh-my-pi repository
(`github.com/can1357/oh-my-pi`, `.omp/commands/`).

## Arguments

`$ARGUMENTS` (optional): `--days <n>`, default `7`. Only open issues created
within that window are considered.

## 1. Fetch

```
github { op: "search_issues", query: "is:open", since: "<n>d", limit: 50 }
```

List the repository's labels with
`gh api 'repos/{owner}/{repo}/labels?per_page=100' --paginate --jq '.[].name'`.

## 2. Pick candidates

Skip issues labeled `triaged` (when the repository has that label) and issues
whose labels already meet every applicable requirement in step 3.

## 3. Classify

Read the title, the body, and every comment before deciding; a sparse body is
often explained in the comments. Apply a label only if it exists in the
repository.

- **Type, exactly one.** GitHub's default labels when present: `bug`
  (existing behavior is broken: crash, error, regression), `enhancement` (new
  or improved behavior), `question` (how-to or usage), `documentation`
  (missing, wrong, or outdated docs), `duplicate` (a clear duplicate; record
  the original's number for the summary), `invalid` (spam, off-topic, or not
  actionable).
- **Priority, only for `bug`, and only if the repository has priority
  labels** (for example `prio:p0` to `prio:p3`, or `P0` to `P3`):
  - p0: critical blocker, data loss, a security break, or an unusable
    workflow.
  - p1: a common workflow is broken; fix soon.
  - p2: a workaround exists; most users are not blocked.
  - p3: an edge case or minor issue.
- **Area, every one that applies,** from the repository's remaining labels
  (anything that is not a type, priority, or meta label). Apply an area only
  when the issue names it explicitly: a component, provider, platform, or
  file.
- **Never apply automatically:** `good first issue`, `help wanted`, or
  `wontfix`. These need a maintainer's judgment.

## 4. Apply

Add labels with the REST API; this never removes existing labels:

```bash
gh api -X POST "repos/{owner}/{repo}/issues/<N>/labels" -f 'labels[]=bug' -f 'labels[]=prio:p1'
```

## 5. Summary

```
## Triage summary

| # | Title | Added labels | Skipped |
|---|-------|--------------|---------|
```

Then `Processed: X | Labeled: Y | Skipped: Z`, and list each `duplicate` with
the issue it duplicates so a maintainer can close it.
