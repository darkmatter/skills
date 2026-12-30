---
title: "Schema.decodeUnknownSync"
when: "Decode unknown input in synchronous code that is allowed to throw."
tags:
  - "schema"
  - "decodeUnknownSync"
  - "sync"
source:
  - "packages/effect/SCHEMA.md"
  - "packages/effect/src/Schema.ts"
---

# Schema.decodeUnknownSync

```typescript
import { Schema } from "effect"

const schema = Schema.Struct({ a: Schema.Number })
const schemaFromJsonString = Schema.fromJsonString(schema)

export const parsed = Schema.decodeUnknownSync(schemaFromJsonString)(`{"a":1,"b":2}`)
```

Inside Effect code, use `decodeUnknownEffect` so the failure stays in the error channel.
