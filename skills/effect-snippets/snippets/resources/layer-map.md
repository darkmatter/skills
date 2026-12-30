---
title: "LayerMap.Service"
when: "Build and cache a scoped resource per key, such as a tenant id."
tags:
  - "LayerMap"
  - "resource"
  - "tenant"
source:
  - "ai-docs/src/01_effect/05_resources/30_layer-map.ts"
  - "packages/effect/src/LayerMap.ts"
---

# LayerMap.Service

```typescript
import { Context, Effect, Layer, LayerMap } from "effect"

class DatabasePool extends Context.Service<DatabasePool, {
  readonly tenantId: string
}>()("app/DatabasePool") {
  static readonly layer = (tenantId: string) =>
    Layer.succeed(DatabasePool, DatabasePool.of({ tenantId }))
}

export class PoolMap extends LayerMap.Service<PoolMap>()("app/PoolMap", {
  lookup: (tenantId: string) => DatabasePool.layer(tenantId),
  idleTimeToLive: "1 minute"
}) {}

export const query = Effect.gen(function* () {
  const pool = yield* DatabasePool
  return pool.tenantId
}).pipe(Effect.provide(PoolMap.get("acme")))
```

Provide `PoolMap.layer` to the program. `PoolMap.get(key)` supplies the resource for that key.
