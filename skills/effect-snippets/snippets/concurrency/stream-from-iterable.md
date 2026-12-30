---
title: "Stream.fromIterable"
when: "Turn an array or other iterable into a Stream."
tags:
  - "stream"
  - "fromIterable"
source:
  - "ai-docs/src/03_stream/10_creating-streams.ts"
  - "packages/effect/src/Stream.ts"
---

# Stream.fromIterable

```typescript
import { Stream } from "effect"

export const numbers = Stream.fromIterable<number>([1, 2, 3, 4, 5])
```

Use a Stream when values arrive over time or should be processed with backpressure. Use `Effect.forEach` for a simple in-memory list.
