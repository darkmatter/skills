---
title: "Schema.fromJsonString"
when: "Parse a JSON string and validate it with one schema."
tags:
  - "schema"
  - "json"
  - "fromJsonString"
source:
  - "packages/effect/SCHEMA.md"
  - "packages/effect/src/Schema.ts"
---

# Schema.fromJsonString

```typescript
import { Schema } from "effect"

const Move = Schema.Struct({
  from: Schema.String,
  to: Schema.String
})

const MoveFromJson = Schema.fromJsonString(Move)

export const decodeMove = (jsonString: string) =>
  Schema.decodeUnknownEffect(MoveFromJson)(jsonString)

export const encodeMove = (move: typeof Move.Type) =>
  Schema.encodeEffect(MoveFromJson)(move)
```

Decode with the `fromJsonString` schema, not the inner struct. This replaces `JSON.parse` plus a second validation step.
