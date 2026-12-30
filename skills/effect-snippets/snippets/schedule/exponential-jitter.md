---
title: "Schedule exponential backoff"
when: "Retry with capped exponential delays, jitter, and an attempt limit."
tags:
  - "schedule"
  - "exponential"
  - "jitter"
  - "retry"
source:
  - "ai-docs/src/06_schedule/10_schedules.ts"
---

# Schedule exponential backoff

```typescript
import { Schedule } from "effect"

export const productionRetrySchedule = Schedule.min([
  Schedule.exponential("250 millis"),
  Schedule.spaced("10 seconds")
]).pipe(
  Schedule.jittered,
  Schedule.upTo({ times: 5 })
)
```

`Schedule.min` with `spaced` caps the delay. Add jitter so many clients do not retry in lockstep.
