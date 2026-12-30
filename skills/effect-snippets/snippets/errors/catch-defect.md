---
title: "Effect.catchDefect"
when: "Recover from an unexpected defect while leaving typed failures intact."
tags:
  - "error"
  - "defect"
  - "catchDefect"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.catchDefect

```typescript
import { Effect } from "effect"

export const guarded = Effect.die("boom").pipe(
  Effect.catchDefect((defect) => Effect.logError(`defect: ${defect}`))
)
```

Defects are unexpected. Prefer typed errors for recoverable failures, and use `catchDefect` only at a supervision boundary.
