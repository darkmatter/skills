---
title: "Schema.TaggedClass and Schema.Union"
when: "Model a discriminated union of domain variants."
tags:
  - "schema"
  - "TaggedClass"
  - "Union"
  - "tag"
source:
  - "packages/effect/src/Schema.ts"
  - "ai-docs/src/01_effect/04_errors/20_reason-errors.ts"
---

# Schema.TaggedClass and Schema.Union

```typescript
import { Schema } from "effect"

export class Placed extends Schema.TaggedClass<Placed>()("Placed", {
  orderId: Schema.String
}) {}

export class Shipped extends Schema.TaggedClass<Shipped>()("Shipped", {
  orderId: Schema.String
}) {}

export const OrderEvent = Schema.Union([Placed, Shipped])
```

Give each variant a `_tag`. Decode the union at the boundary, then match on `_tag`.
