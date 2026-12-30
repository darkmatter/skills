---
title: "Match.tag"
when: "Match a discriminated union by `_tag` with exhaustiveness checking."
tags:
  - "match"
  - "tag"
  - "union"
source:
  - "packages/effect/src/Match.ts"
---

# Match.tag

```typescript
import { Match, pipe } from "effect"

type Status =
  | { readonly _tag: "Ok"; readonly value: string }
  | { readonly _tag: "Err"; readonly message: string }

export const render = (status: Status) =>
  pipe(
    Match.type<Status>(),
    Match.tag("Ok", ({ value }) => value),
    Match.tag("Err", ({ message }) => message),
    Match.exhaustive
  )(status)
```

`Match.exhaustive` fails to compile when a tag is missing. Add a case for every variant.
