---
title: "Config.all"
when: "Read several related settings as one struct."
tags:
  - "config"
  - "all"
  - "struct"
source:
  - "packages/effect/CONFIG.md"
---

# Config.all

```typescript
import { Config, ConfigProvider, Effect } from "effect"

const dbConfig = Config.all({
  host: Config.String("host"),
  port: Config.Int("port")
})

const provider = ConfigProvider.fromUnknown({
  host: "localhost",
  port: 5432
})

export const result = Effect.runSync(dbConfig.parse(provider))
```

Group related keys with `Config.all`. For larger shapes, prefer `Config.schema`.
