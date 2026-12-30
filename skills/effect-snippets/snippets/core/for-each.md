---
title: "Effect.forEach"
when: "Apply an Effect to each item in an iterable and collect the results."
tags:
  - "effect"
  - "forEach"
  - "concurrency"
source:
  - "packages/effect/src/Effect.ts"
  - "ai-docs/src/05_batching/10_request-resolver.ts"
---

# Effect.forEach

```typescript
import { Effect } from "effect"

export const upper = Effect.forEach(
  ["ada", "lin"],
  (name) => Effect.succeed(name.toUpperCase()),
  { concurrency: 2 }
)
```

Use `Effect.forEach` instead of `Promise.all` plus `array.map`. Set `concurrency` when the work is independent.
