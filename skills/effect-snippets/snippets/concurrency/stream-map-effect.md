---
title: "Stream.mapEffect"
when: "Transform each stream element with an Effect and a concurrency limit."
tags:
  - "stream"
  - "mapEffect"
  - "concurrency"
source:
  - "ai-docs/src/03_stream/20_consuming-streams.ts"
  - "packages/effect/src/Stream.ts"
---

# Stream.mapEffect

```typescript
import { Effect, Stream } from "effect"

export const enriched = Stream.fromIterable(["a", "b", "c"]).pipe(
  Stream.mapEffect(
    (value) => Effect.succeed(value.toUpperCase()),
    { concurrency: 4 }
  )
)
```

Use `Stream.map` for pure transforms. Use `mapEffect` when each element needs I/O.
