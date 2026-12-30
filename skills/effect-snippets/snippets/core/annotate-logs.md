---
title: "Effect.annotateLogs"
when: "Attach structured fields to every log line emitted by an Effect."
tags:
  - "effect"
  - "log"
  - "annotateLogs"
source:
  - "ai-docs/src/08_observability/10_logging.ts"
---

# Effect.annotateLogs

```typescript
import { Effect } from "effect"

export const checkout = Effect.logInfo("validating cart").pipe(
  Effect.annotateLogs({
    service: "checkout-api",
    route: "POST /checkout"
  })
)
```

Prefer structured annotations over interpolating identifiers into the message string.
