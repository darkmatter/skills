---
title: "Effect.catchTags"
when: "Recover from several tagged errors with a handler per tag."
tags:
  - "error"
  - "catchTags"
source:
  - "ai-docs/src/01_effect/04_errors/10_catch-tags.ts"
---

# Effect.catchTags

```typescript
import { Effect, Schema } from "effect"

class ValidationError extends Schema.TaggedError<ValidationError>()("ValidationError", {
  message: Schema.String
}) {}
class NetworkError extends Schema.TaggedError<NetworkError>()("NetworkError", {
  statusCode: Schema.Int
}) {}

declare const fetchUser: (id: string) => Effect.Effect<string, ValidationError | NetworkError>

export const userOrFallback = fetchUser("123").pipe(
  Effect.catchTags({
    ValidationError: (error) => Effect.succeed(`Validation failed: ${error.message}`),
    NetworkError: (error) => Effect.succeed(`Network request failed with status ${error.statusCode}`)
  })
)
```

Use `catchTags` when each tag needs a different recovery. Use `catchTag` with an array when the recovery is the same.
