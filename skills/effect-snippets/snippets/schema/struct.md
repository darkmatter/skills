---
title: "Schema.Struct"
when: "Describe an object shape for decoding and encoding."
tags:
  - "schema"
  - "struct"
  - "object"
source:
  - "packages/effect/src/Schema.ts"
  - "packages/effect/SCHEMA.md"
---

# Schema.Struct

```typescript
import { Schema } from "effect"

export const User = Schema.Struct({
  id: Schema.Int,
  name: Schema.NonEmptyString
})

export type User = typeof User.Type
```

Infer the type from the schema. Do not repeat the same contract as a handwritten interface.
