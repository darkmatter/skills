---
title: "Effect.fnUntraced"
when: "Define a reusable generator function that should skip tracing and stack-frame capture."
tags:
  - "effect"
  - "fnUntraced"
  - "library"
  - "hot-path"
source:
  - "ai-docs/src/01_effect/01_basics/02_effect-fn.ts"
---

# Effect.fnUntraced

```typescript
import { Effect, Schema } from "effect"

class SomeError extends Schema.TaggedError<SomeError>()("SomeError", {
  message: Schema.String
}) {}

export const validateBatchSize = Effect.fnUntraced(
  function* (size: number): Effect.fn.Return<number, SomeError> {
    if (!Number.isInteger(size) || size <= 0) {
      return yield* new SomeError({ message: "Batch size must be a positive integer" })
    }
    return size
  }
)
```

Use `Effect.fnUntraced` for library helpers and hot paths. Use `Effect.fn("name")` when the function is a useful tracing boundary.
