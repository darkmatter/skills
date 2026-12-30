---
title: "Effect.unwrapReason"
when: "Move a tagged error's reason union into the error channel for catchTags."
tags:
  - "error"
  - "unwrapReason"
  - "reason"
source:
  - "ai-docs/src/01_effect/04_errors/20_reason-errors.ts"
---

# Effect.unwrapReason

```typescript
import { Effect, Schema } from "effect"

class RateLimitError extends Schema.TaggedError<RateLimitError>()("RateLimitError", {
  retryAfter: Schema.Finite
}) {}
class AiError extends Schema.TaggedError<AiError>()("AiError", {
  reason: RateLimitError
}) {}

declare const callModel: Effect.Effect<string, AiError>

export const unwrapAndHandle = callModel.pipe(
  Effect.unwrapReason("AiError"),
  Effect.catchTags({
    RateLimitError: (reason) => Effect.succeed(`Back off for ${reason.retryAfter} seconds`)
  })
)
```

Unwrap only when the next handlers should see the reason tags directly.
