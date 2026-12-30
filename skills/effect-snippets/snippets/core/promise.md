---
title: "Effect.promise"
when: "Wrap a Promise that is not expected to reject."
tags:
  - "effect"
  - "promise"
  - "async"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.promise

```typescript
import { Effect } from "effect"

export const now = Effect.promise(() => Promise.resolve(Date.now()))
```

A rejection from `Effect.promise` becomes a defect. Use `Effect.tryPromise` when rejection is expected.
