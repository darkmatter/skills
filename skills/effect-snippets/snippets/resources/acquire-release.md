---
title: "Effect.acquireRelease"
when: "Acquire a resource and guarantee its release when the scope closes."
tags:
  - "resource"
  - "acquireRelease"
  - "scope"
source:
  - "ai-docs/src/01_effect/05_resources/10_acquire-release.ts"
  - "packages/effect/src/Effect.ts"
---

# Effect.acquireRelease

```typescript
import { Effect } from "effect"

export const withHandle = Effect.acquireRelease(
  Effect.sync(() => ({ closed: false, close() { this.closed = true } })),
  (handle) => Effect.sync(() => handle.close())
)
```

The acquire effect must run inside a scope, usually a Layer or `Effect.scoped`. Do not open the resource and close it by hand.
