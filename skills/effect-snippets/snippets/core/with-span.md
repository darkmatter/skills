---
title: "Effect.withSpan"
when: "Attach a tracing span to an Effect."
tags:
  - "effect"
  - "span"
  - "tracing"
  - "observability"
source:
  - "ai-docs/src/01_effect/01_basics/01_effect-gen.ts"
  - "packages/effect/src/Effect.ts"
---

# Effect.withSpan

```typescript
import { Effect } from "effect"

export const program = Effect.log("working").pipe(
  Effect.withSpan("fileProcessing", {
    attributes: { method: "Effect.gen" }
  })
)
```

`Effect.fn("name")` already creates a span. Add `withSpan` to an `Effect.gen` or combinator pipeline.
