---
title: "Effect.race"
when: "Return the first of two Effects to succeed and interrupt the other."
tags:
  - "race"
  - "concurrency"
  - "fiber"
source:
  - "packages/effect/src/Effect.ts"
---

# Effect.race

```typescript
import { Effect } from "effect"

export const first = Effect.race(
  Effect.sleep("10 millis").pipe(Effect.as("slow")),
  Effect.succeed("fast")
)
```

The loser is interrupted. Use `Effect.raceAll` for more than two Effects.
