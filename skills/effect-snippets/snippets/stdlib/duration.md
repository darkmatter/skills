---
title: "Duration"
when: "Pass a delay, timeout, or TTL as a Duration input."
tags:
  - "duration"
  - "timeout"
  - "ttl"
source:
  - "packages/effect/src/Duration.ts"
  - "packages/effect/src/Effect.ts"
---

# Duration

```typescript
import { Duration, Effect } from "effect"

export const pause = Effect.sleep(Duration.millis(250))
export const alsoPause = Effect.sleep("250 millis")
```

Most Effect APIs accept a Duration input string. Prefer that over manual millisecond math.
