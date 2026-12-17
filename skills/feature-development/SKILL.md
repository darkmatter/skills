---
name: feature-development
description: Coordinate feature work through delegated specialist subagents, shared contracts, and verified handoffs, including small single-owner changes.
---

# Feature development

Name the user, action, and observable result. Use `definition-of-done` when scope or evidence needs clarification, and ADR-0016 when Gherkin acceptance scenarios apply.

Trace the action across the product to map changes, producers, consumers, and blocking decisions. When the client requires an `architect`, run it in a separate session to trace these impacts before nontrivial implementation and for explicit plan or design requests. If the required architect or session is unavailable, block rather than substitute. The architect is read-only: it never writes or owns files, even shared ones, and never delegates. Main waits for the architect’s report, shows it in full to the user, and stops for plan-only requests.

Agree on shared contracts, including failure cases, with one owner per contract. Order work by dependencies and run disjoint tasks in parallel.

Use the client or project routing map for owner names and owned roots. Main only coordinates, delegates all implementation, and verifies changed paths and evidence—never implements. Every code change, even a tiny single-owner edit, requires a real separate subagent session: fresh per owner and work item, reused only for same-owner, same-item follow-ups. Role-playing or loading a skill is not delegation. If the required owner or session is unavailable, block.

Path beats task type, even for colocated tests. Only the owning specialist writes its tree, including tests, manifests, generators, generated output, and formatting. Never reassign owned paths, even shared ones. Assign each otherwise-unowned file separately (e.g., a root lockfile) to exactly one specialist; never overlap writes.

Do not forward transcripts. Send each implementation owner only their part of the plan: outcomes, exact writable paths, relevant public contracts, constraints, required checks, and blockers. Notify consumers when a contract changes. Each specialist session loads only the skills relevant to its assignment.

Assign integration only when actual wiring changes are needed, and only to the owner of those paths; confirm producers and consumers agree. Defer separate independent acceptance to `builder-tester` only when its conditions apply, then match evidence to the agreed outcome.
