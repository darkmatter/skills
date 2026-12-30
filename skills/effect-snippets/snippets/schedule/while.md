---
title: "Schedule.while"
when: "Continue a retry schedule only while the error is retryable."
tags:
  - "schedule"
  - "while"
  - "retryable"
source:
  - "ai-docs/src/06_schedule/10_schedules.ts"
---

# Schedule.while

```typescript
import { Schedule, Schema } from "effect"

class HttpError extends Schema.TaggedError<HttpError>()("HttpError", {
  status: Schema.Int,
  retryable: Schema.Boolean
}) {}

export const retryableOnly = Schedule.exponential("200 millis").pipe(
  Schedule.setInputType<HttpError>(),
  Schedule.while(({ input }) => input.retryable)
)
```

Fail fast on non-retryable errors even when attempts remain.
