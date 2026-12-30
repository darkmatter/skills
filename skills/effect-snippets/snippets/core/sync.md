---
title: "Effect.sync"
when: "Wrap a synchronous side effect that is not expected to throw."
tags:
  - "effect"
  - "sync"
  - "side-effect"
source:
  - "ai-docs/src/01_effect/01_basics/10_creating-effects.ts"
  - "packages/effect/src/Effect.ts"
---

# Effect.sync

```typescript
import { Effect } from "effect"

export const fromSyncSideEffect = Effect.sync(() => Date.now())
```

If the thunk can throw, use `Effect.try` and map the cause to a tagged error. A throw from `Effect.sync` becomes a defect.
