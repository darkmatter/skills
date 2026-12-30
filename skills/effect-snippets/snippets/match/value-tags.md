---
title: "Match.valueTags"
when: "Match a tagged value with one handler object."
tags:
  - "match"
  - "valueTags"
  - "tag"
source:
  - "packages/effect/src/Match.ts"
---

# Match.valueTags

```typescript
import { Match } from "effect"

type Status = { readonly _tag: "Success"; readonly data: string }

export const message = (success: Status) =>
  Match.valueTags(success, {
    Success: (result) => `Success: ${result.data}`
  })
```

Use `valueTags` for a one-shot match. Use `Match.type` plus `Match.tag` when the matcher is reused.
