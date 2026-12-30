---
title: "Effect.fn"
when: "Define a reusable Effect function that should create a tracing span."
tags:
  - "effect"
  - "fn"
  - "tracing"
  - "span"
source:
  - "ai-docs/src/01_effect/01_basics/02_effect-fn.ts"
---

# Effect.fn

```typescript
import { Effect, Schema } from "effect"

class SomeError extends Schema.TaggedError<SomeError>()("SomeError", {
  message: Schema.String
}) {}

export const loadCount = Effect.fn("loadCount")(
  function* (n: number): Effect.fn.Return<string, SomeError> {
    yield* Effect.logInfo("Received number:", n)
    if (n < 0) {
      return yield* new SomeError({ message: "n must be >= 0" })
    }
    return String(n)
  },
  Effect.annotateLogs({ method: "loadCount" })
)
```

Pass extra combinators as arguments to `Effect.fn`. Do not `.pipe` the function itself. The name string should match the function name.
