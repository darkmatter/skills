---
title: "Effect.succeed"
when: "Lift a value you already have into a succeeding Effect."
tags:
  - "effect"
  - "succeed"
  - "constructor"
source:
  - "ai-docs/src/01_effect/01_basics/10_creating-effects.ts"
---

# Effect.succeed

```typescript
import { Effect } from "effect"

export const fromValue = Effect.succeed({ env: "prod", retries: 3 })
```

Use `Effect.succeed` for in-memory values. Use `Effect.sync` when producing the value has a synchronous side effect.
