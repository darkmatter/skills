---
title: "Config.orElse"
when: "Fall back to another Config after absence or a config error."
tags:
  - "config"
  - "orElse"
  - "fallback"
source:
  - "packages/effect/CONFIG.md"
  - "packages/effect/src/Config.ts"
---

# Config.orElse

```typescript
import { Config } from "effect"

export const host = Config.String("HOST").pipe(
  Config.orElse(() => Config.succeed("localhost"))
)
```

`orElse` handles absence and config errors. `withDefault` handles absence only.
