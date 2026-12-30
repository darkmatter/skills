---
title: "Effect.callback"
when: "Wrap a callback-style asynchronous API and cancel it on interrupt."
tags:
  - "effect"
  - "callback"
  - "interrupt"
  - "finalizer"
source:
  - "ai-docs/src/01_effect/01_basics/10_creating-effects.ts"
---

# Effect.callback

```typescript
import { Effect } from "effect"

export const fromCallback = Effect.callback<number>((resume) => {
  const timeoutId = setTimeout(() => {
    resume(Effect.succeed(200))
  }, 10)

  return Effect.sync(() => {
    clearTimeout(timeoutId)
  })
})
```

Call `resume` at most once. Return a cleanup effect so interruption can cancel the callback source.
