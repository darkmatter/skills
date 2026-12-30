---
title: "Layer.unwrap"
when: "Choose or build a Layer from Config or another Effect."
tags:
  - "layer"
  - "unwrap"
  - "config"
source:
  - "ai-docs/src/01_effect/03_services/20_layer-unwrap.ts"
---

# Layer.unwrap

```typescript
import { Config, Context, Effect, Layer } from "effect"

class MessageStore extends Context.Service<MessageStore, {
  readonly all: Effect.Effect<ReadonlyArray<string>>
}>()("myapp/MessageStore") {}

const layerInMemory = Layer.succeed(MessageStore, MessageStore.of({
  all: Effect.succeed([])
}))

export const MessageStoreLive = Layer.unwrap(
  Effect.gen(function* () {
    const useInMemory = yield* Config.Boolean("MESSAGE_STORE_IN_MEMORY").pipe(
      Config.withDefault(false)
    )
    if (useInMemory) return layerInMemory
    const remoteUrl = yield* Config.URL("MESSAGE_STORE_URL")
    yield* Effect.log(remoteUrl.href)
    return layerInMemory
  })
)
```

Read Config inside the unwrap Effect, then return the concrete Layer. Do not read `process.env` in domain code.
