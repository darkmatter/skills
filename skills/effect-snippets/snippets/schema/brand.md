---
title: "Schema.brand"
when: "Give a validated value a distinct TypeScript brand, such as an id type."
tags:
  - "schema"
  - "brand"
  - "id"
source:
  - "packages/effect/SCHEMA.md"
  - "ai-docs/src/40_sql/10_basics.ts"
---

# Schema.brand

```typescript
import { Schema } from "effect"

export const GroupId = Schema.String.pipe(Schema.brand("GroupId"))
export type GroupId = typeof GroupId.Type
```

Decode into the branded type at the boundary so plain strings cannot be mixed with ids.
