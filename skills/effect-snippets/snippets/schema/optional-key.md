---
title: "Schema.optionalKey"
when: "Allow a struct field to be absent from the input object."
tags:
  - "schema"
  - "optionalKey"
  - "optional"
source:
  - "packages/effect/src/Schema.ts"
---

# Schema.optionalKey

```typescript
import { Schema } from "effect"

export const Person = Schema.Struct({
  name: Schema.String,
  nickname: Schema.optionalKey(Schema.String)
})
```

`optionalKey` means the key may be missing. `Schema.optional` also accepts `undefined` as a present value.
