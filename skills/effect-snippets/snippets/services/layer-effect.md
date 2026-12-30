---
title: "Layer.effect"
when: "Build a service implementation that needs Effect construction or its own dependencies."
tags:
  - "layer"
  - "Layer.effect"
  - "service"
source:
  - "ai-docs/src/01_effect/03_services/01_service.ts"
  - "packages/effect/src/Layer.ts"
---

# Layer.effect

```typescript
import { Context, Effect, Layer } from "effect"

class Clock extends Context.Service<Clock, { readonly now: Effect.Effect<number> }>()("app/Clock") {}

export const ClockLive = Layer.effect(
  Clock,
  Effect.sync(() => Clock.of({ now: Effect.sync(() => Date.now()) }))
)
```

Use `Layer.effect` when construction is effectful. Use `Layer.succeed` for a ready implementation.
