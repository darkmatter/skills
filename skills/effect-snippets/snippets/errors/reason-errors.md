---
title: "Effect.catchReason"
when: "Recover from a tagged error whose `reason` field is itself a tagged union."
tags:
  - "error"
  - "reason"
  - "catchReason"
  - "catchReasons"
source:
  - "ai-docs/src/01_effect/04_errors/20_reason-errors.ts"
---

# Effect.catchReason

```typescript
import { Effect, Schema } from "effect"

class RateLimitError extends Schema.TaggedError<RateLimitError>()("RateLimitError", {
  retryAfter: Schema.Finite
}) {}
class QuotaExceededError extends Schema.TaggedError<QuotaExceededError>()("QuotaExceededError", {
  limit: Schema.Int
}) {}
class AiError extends Schema.TaggedError<AiError>()("AiError", {
  reason: Schema.Union([RateLimitError, QuotaExceededError])
}) {}

declare const callModel: Effect.Effect<string, AiError>

export const handleOneReason = callModel.pipe(
  Effect.catchReason(
    "AiError",
    "RateLimitError",
    (reason) => Effect.succeed(`Retry after ${reason.retryAfter} seconds`),
    (reason) => Effect.succeed(`Model call failed for reason: ${reason._tag}`)
  )
)
```

Keep the outer error tagged and put the variant in `reason`. Use `Effect.unwrapReason` when you want the reasons in the error channel.
