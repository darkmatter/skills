---
title: "Effect.repeat"
when: "Repeat a successful Effect according to a Schedule."
tags:
  - "repeat"
  - "schedule"
  - "poll"
source:
  - "packages/effect/src/Effect.ts"
  - "ai-docs/src/06_schedule/10_schedules.ts"
---

# Effect.repeat

```typescript
import { Effect, Schedule } from "effect"

export const poll = Effect.log("tick").pipe(
  Effect.repeat(Schedule.spaced("30 seconds"))
)
```

`retry` repeats after failure. `repeat` repeats after success. Use a Stream when each poll result should be consumed.
