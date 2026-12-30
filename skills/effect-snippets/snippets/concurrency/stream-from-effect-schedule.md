---
title: "Stream.fromEffectSchedule"
when: "Poll an Effect on a Schedule and emit each result as a Stream."
tags:
  - "stream"
  - "schedule"
  - "poll"
source:
  - "ai-docs/src/03_stream/10_creating-streams.ts"
---

# Stream.fromEffectSchedule

```typescript
import { Effect, Schedule, Stream } from "effect"

export const samples = Stream.fromEffectSchedule(
  Effect.succeed(3),
  Schedule.spaced("30 seconds")
).pipe(Stream.take(3))
```

Use this for health checks or refresh loops. Bound the stream with `take` when the consumer should stop.
