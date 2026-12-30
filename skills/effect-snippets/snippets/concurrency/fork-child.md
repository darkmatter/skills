---
title: "Effect.forkChild"
when: "Start a child fiber that is interrupted when the parent completes."
tags:
  - "fiber"
  - "forkChild"
  - "concurrency"
source:
  - "ai-docs/src/09_testing/10_effect-tests.ts"
  - "packages/effect/src/Effect.ts"
---

# Effect.forkChild

```typescript
import { Effect, Fiber } from "effect"

export const program = Effect.gen(function* () {
  const fiber = yield* Effect.forkChild(
    Effect.sleep("1 second").pipe(Effect.as("done" as const))
  )
  return yield* Fiber.join(fiber)
})
```

Effect 4 uses `Effect.forkChild` for a child fiber. Join the fiber when you need its result.
