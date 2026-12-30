---
title: "Effect.catchTag"
when: "Recover from one tagged error, or from several tags with the same handler."
tags:
  - "error"
  - "catchTag"
  - "tag"
source:
  - "ai-docs/src/01_effect/04_errors/01_error-handling.ts"
---

# Effect.catchTag

```typescript
import { Effect, Schema } from "effect"

class ParseError extends Schema.TaggedError<ParseError>()("ParseError", {
  input: Schema.String
}) {}
class ReservedPortError extends Schema.TaggedError<ReservedPortError>()("ReservedPortError", {
  port: Schema.Int
}) {}

declare const loadPort: (input: string) => Effect.Effect<number, ParseError | ReservedPortError>

export const recovered = loadPort("80").pipe(
  Effect.catchTag(["ParseError", "ReservedPortError"], () => Effect.succeed(3000))
)
```

Pass one tag or an array of tags. Handle remaining errors with `Effect.catch` after the tagged recovery.
