---
title: "Fiber.join"
when: "Wait for a fiber and get its success value or failure."
tags:
  - "fiber"
  - "join"
source:
  - "ai-docs/src/09_testing/10_effect-tests.ts"
  - "packages/effect/src/Fiber.ts"
---

# Fiber.join

```typescript
import { Effect, Fiber } from "effect"

export const program = Effect.gen(function* () {
  const fiber = yield* Effect.forkChild(Effect.succeed(42))
  return yield* Fiber.join(fiber)
})
```

`Fiber.join` fails if the fiber fails. Use `Fiber.await` when you need the `Exit`.
