---
title: "Effect.forkScoped"
when: "Start a fiber that lives until the current scope closes."
tags:
  - "fiber"
  - "forkScoped"
  - "scope"
source:
  - "ai-docs/src/01_effect/06_running/10_run-main.ts"
  - "packages/effect/src/Effect.ts"
---

# Effect.forkScoped

```typescript
import { Effect } from "effect"

export const worker = Effect.forkScoped(Effect.gen(function* () {
  while (true) {
    yield* Effect.logInfo("Working...")
    yield* Effect.sleep("1 second")
  }
}))
```

Use `forkScoped` for background work owned by a Layer or request scope. The fiber is interrupted when the scope closes.
