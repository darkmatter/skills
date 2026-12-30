---
title: "Effect.all"
when: "Run a tuple, iterable, or struct of Effects and collect the results."
tags:
  - "effect"
  - "all"
  - "concurrency"
  - "collect"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.all

```typescript
import { Effect } from "effect"

export const program = Effect.all(
  {
    user: Effect.succeed("ada"),
    count: Effect.succeed(2)
  },
  { concurrency: "unbounded" }
)
```

Pass `{ concurrency }` when the Effects are independent. Sequential execution is the default.
