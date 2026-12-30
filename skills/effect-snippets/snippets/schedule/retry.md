---
title: "Effect.retry"
when: "Retry a failing Effect according to a Schedule."
tags:
  - "retry"
  - "schedule"
source:
  - "ai-docs/src/06_schedule/10_schedules.ts"
  - "packages/effect/src/Effect.ts"
---

# Effect.retry

```typescript
import { Effect, Schedule } from "effect"

declare const fetchUser: Effect.Effect<string, { readonly retryable: boolean }>

export const loadUser = fetchUser.pipe(
  Effect.retry(Schedule.recurs(5))
)
```

Retry only failures that can succeed later. Pair the schedule with `Schedule.while` when some errors are permanent.
