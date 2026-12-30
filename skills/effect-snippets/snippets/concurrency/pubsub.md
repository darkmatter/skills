---
title: "PubSub.bounded"
when: "Broadcast events from one publisher to many subscribers."
tags:
  - "pubsub"
  - "stream"
  - "events"
source:
  - "ai-docs/src/01_effect/07_pubsub/10_pubsub.ts"
---

# PubSub.bounded

```typescript
import { Effect, PubSub, Stream } from "effect"

export const program = Effect.gen(function* () {
  const pubsub = yield* PubSub.bounded<string>({ capacity: 256, replay: 50 })
  yield* Effect.addFinalizer(() => PubSub.shutdown(pubsub))
  yield* PubSub.publish(pubsub, "OrderPlaced")
  return Stream.fromPubSub(pubsub)
})
```

Shut the PubSub down with a finalizer. Use a Queue when each message should be taken by one consumer.
