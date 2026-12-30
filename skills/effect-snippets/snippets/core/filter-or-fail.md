---
title: "Effect.filterOrFail"
when: "Fail an Effect when a success value does not match a predicate."
tags:
  - "effect"
  - "filterOrFail"
  - "validation"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.filterOrFail

```typescript
import { Effect } from "effect"

export const even = Effect.filterOrFail(
  Effect.succeed(5),
  (n) => n % 2 === 0,
  (n) => `Expected even number, got ${n}`
)
```

For untrusted input, decode with Schema first. Use `filterOrFail` for a domain check on an already typed value.
