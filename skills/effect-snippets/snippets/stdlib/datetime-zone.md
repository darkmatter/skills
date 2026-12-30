---
title: "DateTime time zones"
when: "Attach an IANA zone to an instant or read the current zone."
tags:
  - "datetime"
  - "timezone"
  - "zoned"
source:
  - "ai-docs/src/07_datetime/20_time-zones.ts"
---

# DateTime time zones

```typescript
import { DateTime, Effect, Option } from "effect"

export const program = Effect.gen(function* () {
  const now = yield* DateTime.now
  const sydney = now.pipe(DateTime.setZoneNamed("Australia/Sydney"))
  return Option.getOrUndefined(sydney)
})
```

Use `setZoneNamed` when the zone may be invalid. Use `setZoneNamedUnsafe` only for a known-good zone.
