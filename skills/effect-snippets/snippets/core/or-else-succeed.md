---
title: "Effect.orElseSucceed"
when: "Replace any typed failure with a fallback success value."
tags:
  - "effect"
  - "orElseSucceed"
  - "fallback"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.orElseSucceed

```typescript
import { Effect } from "effect"

export const port = Effect.fail("bad").pipe(
  Effect.orElseSucceed(() => 3000)
)
```

Use this for a constant fallback. Use `Effect.catchTag` when the recovery depends on the error.
