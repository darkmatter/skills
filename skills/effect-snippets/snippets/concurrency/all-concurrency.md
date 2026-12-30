---
title: "Effect.all concurrency"
when: "Run independent Effects at the same time with a concurrency limit."
tags:
  - "concurrency"
  - "all"
  - "parallel"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.all concurrency

```typescript
import { Effect } from "effect"

export const program = Effect.all(
  [Effect.succeed(1), Effect.succeed(2), Effect.succeed(3)],
  { concurrency: 2 }
)
```

Set a numeric concurrency or `"unbounded"`. Leave the default when order or resource limits require sequential work.
