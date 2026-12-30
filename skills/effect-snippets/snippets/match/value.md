---
title: "Match.value"
when: "Pattern match on a single value with ordered cases."
tags:
  - "match"
  - "pattern"
source:
  - "packages/effect/src/Match.ts"
---

# Match.value

```typescript
import { Match } from "effect"

export const label = (n: number) =>
  Match.value(n).pipe(
    Match.when(0, () => "zero"),
    Match.when((value) => value > 0, () => "positive"),
    Match.orElse(() => "negative")
  )
```

Finish with `Match.orElse` or `Match.exhaustive`. Prefer Match over a long if/else chain when the cases are data.
