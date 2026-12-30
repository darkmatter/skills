---
title: "Deferred"
when: "Let one fiber wait until another fiber completes a value."
tags:
  - "deferred"
  - "fiber"
  - "concurrency"
source:
  - "packages/effect/src/Deferred.ts"
---

# Deferred

```typescript
import { Deferred, Effect } from "effect"

export const program = Effect.gen(function* () {
  const deferred = yield* Deferred.make<number>()
  yield* Deferred.succeed(deferred, 42)
  return yield* Deferred.await(deferred)
})
```

A Deferred completes once. Use a Queue when many values need to be handed off.
