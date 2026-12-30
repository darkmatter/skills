---
title: "Config.schema"
when: "Decode a structured config object with a Schema."
tags:
  - "config"
  - "schema"
source:
  - "packages/effect/CONFIG.md"
  - "packages/effect/src/Config.ts"
---

# Config.schema

```typescript
import { Config, ConfigProvider, Effect, Schema } from "effect"

const AppConfig = Config.schema(
  Schema.Struct({
    host: Schema.String,
    port: Schema.Int,
    debug: Schema.Boolean
  })
)

const provider = ConfigProvider.fromUnknown({
  host: "localhost",
  port: 8080,
  debug: true
})

export const result = Effect.runSync(AppConfig.parse(provider))
```

Schema decoding converts env strings such as `"8080"` into numbers. Define the schema once and reuse it.
