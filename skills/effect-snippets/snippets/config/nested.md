---
title: "Config.nested"
when: "Read a group of keys under a shared prefix."
tags:
  - "config"
  - "nested"
  - "prefix"
source:
  - "packages/effect/CONFIG.md"
  - "packages/effect/src/Config.ts"
---

# Config.nested

```typescript
import { Config } from "effect"

export const dbConfig = Config.all({
  host: Config.String("host"),
  port: Config.Int("port")
}).pipe(Config.nested("database"))
```

With env providers, nested keys use `_` as the separator, for example `database_host`.
