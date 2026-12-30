---
title: "ConfigProvider.orElse"
when: "Chain config sources so a later provider fills missing keys."
tags:
  - "config"
  - "ConfigProvider"
  - "orElse"
source:
  - "packages/effect/src/ConfigProvider.ts"
  - "packages/effect/CONFIG.md"
---

# ConfigProvider.orElse

```typescript
import { ConfigProvider } from "effect"

const fromFile = ConfigProvider.fromUnknown({
  HOST: "file.example.com"
})
const fromEnv = ConfigProvider.fromEnv()

export const provider = fromEnv.pipe(ConfigProvider.orElse(fromFile))
```

Put per-key overrides first, then the named config file provider. Keep secrets in a redacted config, not scattered env reads.
