---
title: "Semaphore.withPermits"
when: "Limit how many fibers may run a section of work at once."
tags:
  - "semaphore"
  - "concurrency"
  - "limit"
source:
  - "packages/effect/src/Semaphore.ts"
---

# Semaphore.withPermits

```typescript
import { Effect, Semaphore } from "effect"

export const program = Effect.gen(function* () {
  const semaphore = yield* Semaphore.make(2)
  return yield* semaphore.withPermits(1)(Effect.succeed("ok"))
})
```

Create the semaphore once and share it. `withPermits` releases the permits when the effect finishes or is interrupted.
