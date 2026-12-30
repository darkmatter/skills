---
title: "Redacted.value"
when: "Unwrap a secret at the adapter that must pass it to an external API."
tags:
  - "redacted"
  - "secret"
source:
  - "ai-docs/src/01_effect/05_resources/10_acquire-release.ts"
  - "packages/effect/src/Redacted.ts"
---

# Redacted.value

```typescript
import { Redacted } from "effect"

export const password = (pass: Redacted.Redacted<string>) => Redacted.value(pass)
```

Do not log or interpolate a Redacted value. Unwrap it only where the external client requires the raw secret.
