---
title: "Cache.make"
when: "Memoize an Effect lookup by key with capacity and optional TTL."
tags:
  - "cache"
  - "lookup"
  - "ttl"
source:
  - "packages/effect/src/Cache.ts"
---

# Cache.make

```typescript
import { Cache, Effect } from "effect"

export const program = Effect.gen(function* () {
  const cache = yield* Cache.make({
    capacity: 100,
    timeToLive: "1 minute",
    lookup: (id: string) => Effect.succeed(`user:${id}`)
  })
  return yield* Cache.get(cache, "u1")
})
```

Concurrent lookups for the same missing key share one in-flight request. Set `capacity` so the cache cannot grow without bound.
