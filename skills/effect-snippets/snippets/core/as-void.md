---
title: "Effect.asVoid"
when: "Discard a success value and keep only completion."
tags:
  - "effect"
  - "asVoid"
  - "void"
source:
  - "ai-docs/src/01_effect/05_resources/10_acquire-release.ts"
  - "packages/effect/src/Effect.ts"
---

# Effect.asVoid

```typescript
import { Effect } from "effect"

export const done = Effect.succeed({ id: 1 }).pipe(Effect.asVoid)
```

Use `Effect.asVoid` when callers only care that the work finished.
