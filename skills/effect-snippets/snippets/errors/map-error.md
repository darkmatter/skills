---
title: "Effect.mapError"
when: "Translate an error into a domain error without recovering."
tags:
  - "error"
  - "mapError"
source:
  - "ai-docs/src/01_effect/02_schema/10_schema-basics.ts"
  - "packages/effect/src/Effect.ts"
---

# Effect.mapError

```typescript
import { Effect, Schema } from "effect"

class InvalidUserPayload extends Schema.TaggedError<InvalidUserPayload>()("InvalidUserPayload", {
  message: Schema.String
}) {}

declare const decodeUser: (input: unknown) => Effect.Effect<{ readonly id: number }, { readonly message: string }>

export const parseUserPayload = (input: unknown) =>
  decodeUser(input).pipe(
    Effect.mapError((error) => new InvalidUserPayload({ message: error.message }))
  )
```

Map errors at the adapter boundary so callers see domain tags, not library error types.
