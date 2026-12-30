---
title: "Effect.flatMap"
when: "Chain one Effect into another that depends on the first success value."
tags:
  - "effect"
  - "flatMap"
  - "chain"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.flatMap

```typescript
import { Effect } from "effect"

const parse = (input: string) => Effect.succeed(Number(input))

export const doubled = parse("21").pipe(
  Effect.flatMap((n) => Effect.succeed(n * 2))
)
```

For several sequential steps, `Effect.gen` is usually clearer than a long `flatMap` chain.
