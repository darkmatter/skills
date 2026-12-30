---
title: "Layer.succeed"
when: "Provide a ready service implementation that needs no construction effect."
tags:
  - "layer"
  - "Layer.succeed"
source:
  - "packages/effect/src/Layer.ts"
  - "packages/vitest/src/index.ts"
---

# Layer.succeed

```typescript
import { Context, Layer } from "effect"

class Foo extends Context.Service<Foo, "foo">()("Foo") {}

export const FooLive = Layer.succeed(Foo, "foo")
```

The value must already match the service shape. Acquire resources with `Layer.effect` and `Effect.acquireRelease` instead.
