---
title: "Layer.effectDiscard"
when: "Run a Layer for its background work without providing a service."
tags:
  - "layer"
  - "effectDiscard"
  - "background"
source:
  - "ai-docs/src/01_effect/05_resources/20_layer-side-effects.ts"
---

# Layer.effectDiscard

```typescript
import { Effect, Layer } from "effect"

export const BackgroundTask = Layer.effectDiscard(Effect.gen(function* () {
  yield* Effect.logInfo("Starting background task...")
  yield* Effect.forkScoped(Effect.gen(function* () {
    while (true) {
      yield* Effect.sleep("5 seconds")
      yield* Effect.logInfo("Background task running...")
    }
  }))
}))
```

Fork background work with `Effect.forkScoped` so the fiber stops when the Layer scope closes.
