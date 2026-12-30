---
title: "Ref"
when: "Share mutable state safely across fibers."
tags:
  - "ref"
  - "state"
  - "concurrency"
source:
  - "ai-docs/src/09_testing/20_layer-tests.ts"
  - "packages/effect/src/Ref.ts"
---

# Ref

```typescript
import { Effect, Ref } from "effect"

export const program = Effect.gen(function* () {
  const store = yield* Ref.make<ReadonlyArray<string>>([])
  yield* Ref.update(store, (items) => [...items, "one"])
  return yield* Ref.get(store)
})
```

Update through `Ref.update` or `Ref.modify`. Do not close over a mutable array when more than one fiber can write.
