---
title: "Layer.launch"
when: "Run a long-lived Layer as the process entrypoint."
tags:
  - "layer"
  - "launch"
  - "entrypoint"
source:
  - "ai-docs/src/01_effect/06_running/20_layer-launch.ts"
  - "packages/effect/src/Layer.ts"
---

# Layer.launch

```typescript
import { Effect, Layer } from "effect"

const Worker = Layer.effectDiscard(Effect.logInfo("worker ready"))

export const main = Layer.launch(Worker)
```

`Layer.launch` produces `Effect<never>`. Pair it with `BunRuntime.runMain` so signals interrupt the fiber.
