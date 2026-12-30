---
title: "Effect.map"
when: "Transform a successful Effect value with a pure function."
tags:
  - "effect"
  - "map"
  - "transform"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.map

```typescript
import { Effect } from "effect"

export const length = Effect.succeed("ada").pipe(
  Effect.map((name) => name.length)
)
```

Use `Effect.map` for pure transforms. Use `Effect.flatMap` or `Effect.gen` when the next step is itself an Effect.
