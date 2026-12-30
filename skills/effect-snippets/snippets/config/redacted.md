---
title: "Config.Redacted"
when: "Read a secret so logs and string conversion hide the value."
tags:
  - "config"
  - "redacted"
  - "secret"
source:
  - "packages/effect/CONFIG.md"
  - "ai-docs/src/01_effect/05_resources/10_acquire-release.ts"
---

# Config.Redacted

```typescript
import { Config, Effect, Redacted } from "effect"

export const program = Effect.gen(function* () {
  const pass = yield* Config.Redacted("SMTP_PASS")
  return Redacted.value(pass)
})
```

Keep secrets as `Redacted` until the adapter needs the raw value. Call `Redacted.value` only at that boundary.
