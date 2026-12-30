---
title: "Effect.tap"
when: "Run an Effect for its side effect and keep the original success value."
tags:
  - "effect"
  - "tap"
  - "log"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.tap

```typescript
import { Effect } from "effect"

export const logged = Effect.succeed("ada").pipe(
  Effect.tap((name) => Effect.log(`loaded ${name}`))
)
```

`Effect.tap` keeps the original value. Use `Effect.flatMap` when the next Effect should replace the value.
