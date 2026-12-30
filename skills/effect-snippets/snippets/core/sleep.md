---
title: "Effect.sleep"
when: "Wait for a duration using the Effect Clock."
tags:
  - "effect"
  - "sleep"
  - "clock"
  - "duration"
source:
  - "packages/effect/src/Effect.ts"
  - "ai-docs/src/09_testing/10_effect-tests.ts"
---

# Effect.sleep

```typescript
import { Effect } from "effect"

export const pause = Effect.sleep("250 millis")
```

Use `Effect.sleep` instead of `setTimeout` so tests can advance time with `TestClock`.
