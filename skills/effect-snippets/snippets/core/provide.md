---
title: "Effect.provide"
when: "Supply a Layer to an Effect so its service requirements are satisfied."
tags:
  - "effect"
  - "provide"
  - "layer"
source:
  - "packages/effect/src/Effect.ts"
  - "ai-docs/src/01_effect/03_services/20_layer-composition.ts"
---

# Effect.provide

```typescript
import { Context, Effect, Layer } from "effect"

class Config extends Context.Service<Config, { readonly port: number }>()("app/Config") {}

const program = Effect.gen(function* () {
  const config = yield* Config
  return config.port
})

const ConfigLive = Layer.succeed(Config, { port: 3000 })

export const main = program.pipe(Effect.provide(ConfigLive))
```

Provide Layers at the edge. Domain functions should keep their service requirements in the type.
