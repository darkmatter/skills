---
title: "Predicate"
when: "Narrow an unknown value with a reusable runtime guard."
tags:
  - "predicate"
  - "unknown"
  - "guard"
source:
  - "ai-docs/src/10_predicate/01_basics.ts"
  - "packages/effect/src/Predicate.ts"
---

# Predicate

```typescript
import { Predicate } from "effect"

export const readA = (thing: unknown) => {
  if (Predicate.isObject(thing) && Predicate.isNumber(thing.a)) {
    return thing.a
  }
  return undefined
}
```

Use Predicate helpers instead of local `isRecord` functions. For structured input, decode with Schema.
