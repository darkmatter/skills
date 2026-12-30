---
title: "Schema.decodeUnknownEffect"
when: "Decode unknown input inside Effect code and keep the failure typed."
tags:
  - "schema"
  - "decode"
  - "decodeUnknownEffect"
source:
  - "ai-docs/src/01_effect/02_schema/10_schema-basics.ts"
  - "packages/effect/src/Schema.ts"
---

# Schema.decodeUnknownEffect

```typescript
import { Effect, Schema } from "effect"

const User = Schema.Struct({
  id: Schema.Int,
  name: Schema.NonEmptyString
})

export const decodeUser = Schema.decodeUnknownEffect(User)

export const parse = (input: unknown) =>
  Effect.gen(function* () {
    return yield* decodeUser(input)
  })
```

Reuse one decoder at the edge. Effect 4 uses `decodeUnknownEffect`, not a thrown parse.
