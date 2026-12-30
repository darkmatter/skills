---
title: "Stream.paginate"
when: "Read a cursor-based API one page at a time as a Stream."
tags:
  - "stream"
  - "paginate"
  - "cursor"
source:
  - "ai-docs/src/03_stream/10_creating-streams.ts"
  - "packages/effect/src/Stream.ts"
---

# Stream.paginate

```typescript
import { Effect, Option, Stream } from "effect"

export const pages = Stream.paginate(0, (page) =>
  Effect.succeed([
    [`page-${page}`],
    page < 2 ? Option.some(page + 1) : Option.none()
  ] as const)
)
```

Return the next cursor as an Option. `Option.none` ends the stream.
