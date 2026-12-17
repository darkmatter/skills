---
name: e2e-testing
description: Use when setting up an E2E runner or writing, running, or debugging automated end-to-end tests.
---

# Automated end-to-end tests

`when-to-write-tests` decides whether to add coverage. Follow `darkmatter-ts-toolchain` for TypeScript test placement. Automated checks do not replace `builder-tester`’s read-only user acceptance review.

Reuse the existing E2E runner. If missing, report the gap without installing anything unless setup is requested. For new setups, match the project stack, configure only essentials, and run a real user journey to verify it.

- Drive a browser, CLI, or public API and assert the user-visible outcome. For example, rename a project, reopen it, and check the saved name, not just a success toast.
- Confirm the target is a safe test environment. Give each test fresh session state and identifiable, isolated fixtures. Clean up its data even on failure. Route email, payments, and similar effects to test sinks or sandboxes. Never mock the behavior under test.
- Locate controls by role and accessible name or label, scoped to the relevant region. Avoid DOM positions. Wait for the expected result with retrying assertions or bounded polling, not fixed sleeps.
- For critical failures, assert both the visible error and what must remain unchanged.

Run the affected tests. Reproduce failures in isolation and inspect traces or logs. Fix test defects; preserve failures that expose product bugs. Never weaken assertions or mask failures with retries. Report results, blockers, and reproduction steps.
