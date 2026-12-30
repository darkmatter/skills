---
title: "Effect.timeout"
when: "Fail an Effect with TimeoutError if it does not complete in time."
tags:
  - "effect"
  - "timeout"
  - "duration"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.timeout

```typescript
import { Effect } from "effect"

export const limited = Effect.sleep("5 seconds").pipe(
  Effect.timeout("1 second")
)
```

Timeout interrupts the running effect. Use `Effect.timeoutOption` when a timeout should become `Option.none`.
