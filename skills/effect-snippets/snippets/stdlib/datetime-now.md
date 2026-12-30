---
title: "DateTime.now"
when: "Read the current time from the Effect Clock so tests can control it."
tags:
  - "datetime"
  - "clock"
  - "now"
source:
  - "ai-docs/src/07_datetime/10_creating-and-formatting.ts"
  - "packages/effect/src/DateTime.ts"
---

# DateTime.now

```typescript
import { DateTime, Effect } from "effect"

export const program = Effect.gen(function* () {
  const now = yield* DateTime.now
  const endsAt = now.pipe(DateTime.add({ hours: 2 }))
  return DateTime.formatIso(endsAt)
})
```

Use `DateTime.now` instead of `Date.now` or `new Date()` in Effect programs.
