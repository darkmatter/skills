# Cleanup

Run one iteration of the cleanup loop on the current repository: find the
single most valuable cleanup target, finish it completely, verify it, and
report. Each run is independent, so the command can run repeatedly or on a
schedule.

Load the `codebase-cleanup` skill and follow its **Loop iteration** scope.
That skill owns what counts as a target, the bar a target must clear, and the
verification. This command adds only the entry point.

`$ARGUMENTS` (optional): a path, package, or concern that narrows where to
look. Without it, consider the whole repository.

Output exactly `CLEAN: no target above threshold` when nothing clears the bar.

Adapted from the `cleanup` command in the oh-my-pi repository
(`github.com/can1357/oh-my-pi`, `.omp/commands/`).
