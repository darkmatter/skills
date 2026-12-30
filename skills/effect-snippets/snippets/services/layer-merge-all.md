---
title: "Layer.mergeAll"
when: "Combine independent Layers into one Layer that provides every service."
tags:
  - "layer"
  - "mergeAll"
  - "merge"
source:
  - "packages/effect/src/Layer.ts"
  - "packages/platform/bun/src/BunServices.ts"
---

# Layer.mergeAll

```typescript
import { Context, Layer } from "effect"

class A extends Context.Service<A, "a">()("app/A") {}
class B extends Context.Service<B, "b">()("app/B") {}

export const AppLive = Layer.mergeAll(
  Layer.succeed(A, "a"),
  Layer.succeed(B, "b")
)
```

Merge Layers that do not depend on each other. Use `Layer.provide` when one Layer needs another.
