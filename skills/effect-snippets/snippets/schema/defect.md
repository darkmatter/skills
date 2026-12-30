---
title: "Schema.Defect"
when: "Store an unknown thrown cause on a tagged error."
tags:
  - "schema"
  - "Defect"
  - "cause"
source:
  - "ai-docs/src/01_effect/01_basics/10_creating-effects.ts"
  - "packages/effect/src/Schema.ts"
---

# Schema.Defect

```typescript
import { Schema } from "effect"

export class UserLookupError extends Schema.TaggedError<UserLookupError>()("UserLookupError", {
  userId: Schema.Int,
  cause: Schema.Defect()
}) {}
```

Use `Schema.Defect()` for the original cause. Keep the public error fields specific to the operation.
