---
title: "Effect.ensuring"
when: "Run a finalizer after an Effect succeeds, fails, or is interrupted."
tags:
  - "resource"
  - "ensuring"
  - "finalizer"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.ensuring

```typescript
import { Effect } from "effect"

export const program = Effect.succeed("ok").pipe(
  Effect.ensuring(Effect.log("cleanup"))
)
```

Use `ensuring` for local cleanup. Use `acquireRelease` when the resource must live for a Layer or request scope.
