---
title: "Config.String"
when: "Read a string setting from the current ConfigProvider."
tags:
  - "config"
  - "string"
  - "env"
source:
  - "packages/effect/CONFIG.md"
  - "packages/effect/src/Config.ts"
---

# Config.String

```typescript
import { Config, Effect } from "effect"

export const program = Effect.gen(function* () {
  const host = yield* Config.String("HOST")
  yield* Effect.log(host)
})
```

Yield the Config. Do not read `process.env` in domain code. Constructors are capitalized in Effect 4 (`Config.String`).
