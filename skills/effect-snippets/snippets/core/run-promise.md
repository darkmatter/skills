---
title: "Effect.runPromise"
when: "Execute an Effect at a host boundary that expects a Promise."
tags:
  - "effect"
  - "runPromise"
  - "boundary"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.runPromise

```typescript
import { Effect } from "effect"

const program = Effect.succeed(42)

export const result = Effect.runPromise(program)
```

Run at the application edge only. Inside Effect code, yield or compose Effects instead of running them.
