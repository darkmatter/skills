---
title: "Queue.bounded"
when: "Hand off work between fibers with backpressure."
tags:
  - "queue"
  - "concurrency"
  - "backpressure"
source:
  - "packages/effect/src/Queue.ts"
---

# Queue.bounded

```typescript
import { Effect, Queue } from "effect"

export const program = Effect.gen(function* () {
  const queue = yield* Queue.bounded<string>(16)
  yield* Queue.offer(queue, "job-1")
  return yield* Queue.take(queue)
})
```

A bounded queue suspends offer when full. Use `Queue.unbounded` only when unbounded memory is acceptable.
