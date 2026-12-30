---
title: "RequestResolver"
when: "Batch many lookups into one resolver call."
tags:
  - "request"
  - "batch"
  - "resolver"
source:
  - "ai-docs/src/05_batching/10_request-resolver.ts"
---

# RequestResolver

```typescript
import { Effect, Exit, Request, RequestResolver } from "effect"

class GetUserById extends Request.Class<{ readonly id: number }, string, string, never> {}

export const program = Effect.gen(function* () {
  const resolver = yield* RequestResolver.make<GetUserById>(
    Effect.fn(function* (entries) {
      for (const entry of entries) {
        entry.completeUnsafe(Exit.succeed(`user-${entry.request.id}`))
      }
    })
  ).pipe(
    RequestResolver.withCache({ capacity: 1024 })
  )
  return yield* Effect.request(new GetUserById({ id: 1 }), resolver)
})
```

Complete every entry. Concurrent `Effect.request` calls within the delay window share one resolver run.
