---
title: "Effect.orDie"
when: "Turn a remaining typed failure into a defect after recovery is no longer possible."
tags:
  - "effect"
  - "orDie"
  - "defect"
source:
  - "ai-docs/src/06_schedule/10_schedules.ts"
  - "packages/effect/src/Effect.ts"
---

# Effect.orDie

```typescript
import { Effect } from "effect"

export const required = Effect.fail("missing").pipe(Effect.orDie)
```

Use `orDie` only when the caller cannot act on the error. Keep recoverable failures in the error channel.
