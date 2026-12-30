---
title: "Effect.catch"
when: "Recover from every typed error in an Effect."
tags:
  - "error"
  - "catch"
  - "recover"
source:
  - "ai-docs/src/01_effect/04_errors/01_error-handling.ts"
  - "packages/effect/src/Effect.ts"
---

# Effect.catch

```typescript
import { Effect } from "effect"

declare const loadPort: Effect.Effect<number, string>

export const withFallback = loadPort.pipe(
  Effect.catch(() => Effect.succeed(3000))
)
```

Effect 4 uses `Effect.catch`. Recover by tag first when callers can act on a specific error.
