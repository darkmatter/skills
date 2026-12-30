---
title: "Effect.die"
when: "Fail with a defect for a condition the caller cannot recover from."
tags:
  - "error"
  - "die"
  - "defect"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.die

```typescript
import { Effect } from "effect"

export const impossible = Effect.die("invariant violated")
```

Use a tagged error for expected failures. Reserve `Effect.die` for broken invariants.
