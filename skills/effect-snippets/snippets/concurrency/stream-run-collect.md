---
title: "Stream.runCollect"
when: "Run a Stream and collect every output into an array."
tags:
  - "stream"
  - "runCollect"
source:
  - "ai-docs/src/03_stream/20_consuming-streams.ts"
  - "packages/effect/src/Stream.ts"
---

# Stream.runCollect

```typescript
import { Stream } from "effect"

export const collected = Stream.runCollect(
  Stream.fromIterable([1, 2, 3])
)
```

Collect only when the stream is finite and small enough to hold in memory. Use `runDrain` or `runForEach` otherwise.
