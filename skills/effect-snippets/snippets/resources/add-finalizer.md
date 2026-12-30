---
title: "Effect.addFinalizer"
when: "Register cleanup on the current scope."
tags:
  - "resource"
  - "finalizer"
  - "scope"
source:
  - "ai-docs/src/01_effect/07_pubsub/10_pubsub.ts"
  - "packages/effect/src/Effect.ts"
---

# Effect.addFinalizer

```typescript
import { Effect, PubSub } from "effect"

export const program = Effect.gen(function* () {
  const pubsub = yield* PubSub.bounded<string>({ capacity: 16 })
  yield* Effect.addFinalizer(() => PubSub.shutdown(pubsub))
  return pubsub
})
```

Add the finalizer immediately after acquiring the resource so every exit path shuts it down.
