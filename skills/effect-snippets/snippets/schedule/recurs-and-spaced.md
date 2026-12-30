---
title: "Schedule.recurs and Schedule.spaced"
when: "Limit retries by count or wait a fixed delay between attempts."
tags:
  - "schedule"
  - "recurs"
  - "spaced"
source:
  - "ai-docs/src/06_schedule/10_schedules.ts"
  - "packages/effect/src/Schedule.ts"
---

# Schedule.recurs and Schedule.spaced

```typescript
import { Schedule } from "effect"

export const maxRetries = Schedule.recurs(5)
export const spacedPolling = Schedule.spaced("30 seconds")
export const retryBackoffWithLimit = Schedule.max([
  Schedule.exponential("250 millis"),
  Schedule.recurs(6)
])
```

`Schedule.max` continues only while both schedules continue and uses the slower delay.
