---
title: "Schema.encodeEffect"
when: "Encode a typed value back to the schema's encoded representation."
tags:
  - "schema"
  - "encode"
  - "encodeEffect"
source:
  - "ai-docs/src/01_effect/02_schema/10_schema-basics.ts"
  - "packages/effect/src/Schema.ts"
---

# Schema.encodeEffect

```typescript
import { Schema } from "effect"

class User extends Schema.Class<User>("User")({
  id: Schema.Int,
  name: Schema.String
}) {}

export const encodeUser = Schema.encodeEffect(User)
```

`encodeEffect` expects the schema `Type`. Use `encodeUnknownEffect` when the input is not yet typed.
