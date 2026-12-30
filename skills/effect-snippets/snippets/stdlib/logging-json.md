---
title: "Logger.consoleJson"
when: "Emit one JSON log line per Effect log entry."
tags:
  - "logger"
  - "json"
  - "observability"
source:
  - "ai-docs/src/08_observability/10_logging.ts"
---

# Logger.consoleJson

```typescript
import { Layer, Logger } from "effect"

export const JsonLoggerLayer = Logger.layer([Logger.consoleJson])
```

Install the logger Layer at the application edge. Keep domain code on `Effect.log*` so the logger can change.
