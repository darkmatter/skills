---
title: "TestClock.adjust"
when: "Advance virtual time in an it.effect test instead of waiting."
tags:
  - "test"
  - "TestClock"
  - "sleep"
source:
  - "ai-docs/src/09_testing/10_effect-tests.ts"
  - "packages/effect/src/testing/TestClock.ts"
---

# TestClock.adjust

```typescript
import { assert, it } from "@effect/vitest"
import { Effect, Fiber } from "effect"
import { TestClock } from "effect/testing"

it.effect("completes sleep immediately", () =>
  Effect.gen(function* () {
    const fiber = yield* Effect.forkChild(
      Effect.sleep(60_000).pipe(Effect.as("done" as const))
    )
    yield* TestClock.adjust(60_000)
    const value = yield* Fiber.join(fiber)
    assert.strictEqual(value, "done")
  }))
```

Fork the sleeping fiber first, then adjust the clock, then join. `it.effect` installs TestClock; `it.live` uses real time.
