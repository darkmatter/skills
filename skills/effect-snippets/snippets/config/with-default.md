---
title: "Config.withDefault"
when: "Supply a fallback only when a config value is absent."
tags:
  - "config"
  - "withDefault"
  - "default"
source:
  - "packages/effect/CONFIG.md"
  - "packages/effect/src/Config.ts"
---

# Config.withDefault

```typescript
import { Config } from "effect"

export const port = Config.Int("port").pipe(Config.withDefault(3000))
```

`withDefault` recovers absence. Validation errors still fail. Use `Config.orElse` when any config error should fall back.
