---
title: "Effect.tryPromise"
when: "Adapt a rejecting Promise API into a typed Effect at the boundary."
tags:
  - "effect"
  - "tryPromise"
  - "promise"
  - "adapter"
source:
  - "ai-docs/src/01_effect/01_basics/10_creating-effects.ts"
---

# Effect.tryPromise

```typescript
import { Effect, Schema } from "effect"

class UserLookupError extends Schema.TaggedError<UserLookupError>()("UserLookupError", {
  userId: Schema.Int,
  cause: Schema.Defect()
}) {}

export const fetchUser = (userId: number) =>
  Effect.tryPromise({
    try: async () => {
      const response = await fetch(`https://example.test/users/${userId}`)
      if (!response.ok) throw new Error(`status ${response.status}`)
      return response.json() as Promise<{ readonly id: number }>
    },
    catch: (cause) => new UserLookupError({ userId, cause })
  })
```

Map the rejection once at the adapter. The `try` callback also receives an `AbortSignal` when you declare that parameter.
