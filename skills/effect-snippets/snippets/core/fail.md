---
title: "Effect.fail"
when: "Create an Effect that fails with a typed error."
tags:
  - "effect"
  - "fail"
  - "error"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.fail

```typescript
import { Effect, Schema } from "effect"

class MissingId extends Schema.TaggedError<MissingId>()("MissingId", {}) {}

export const missing = Effect.fail(new MissingId())
```

Inside `Effect.gen`, prefer `yield* new MissingId()` or `return yield*` so the error stays in the typed channel. `Effect.fail` is the combinator form.
