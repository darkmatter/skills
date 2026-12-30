---
title: "Effect.scoped"
when: "Close a local scope after an Effect that acquired resources finishes."
tags:
  - "resource"
  - "scoped"
  - "scope"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.scoped

```typescript
import { Effect } from "effect"

const useHandle = Effect.acquireRelease(
  Effect.succeed("handle"),
  () => Effect.void
)

export const program = Effect.scoped(useHandle)
```

`acquireRelease` requires a `Scope`. `Effect.scoped` provides and closes that scope.
