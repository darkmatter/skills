---
title: "it.live"
when: "Run an Effect test against the live clock and runtime services."
tags:
  - "test"
  - "it.live"
  - "clock"
source:
  - "ai-docs/src/09_testing/10_effect-tests.ts"
  - "packages/vitest/README.md"
---

# it.live

```typescript
import { assert, it } from "@effect/vitest"
import { Effect } from "effect"

it.live("uses real time", () =>
  Effect.gen(function* () {
    const startedAt = Date.now()
    yield* Effect.sleep(1)
    assert.isTrue(Date.now() >= startedAt)
  }))
```

Prefer `it.effect` and TestClock. Use `it.live` only when the test must observe real time or live services.
