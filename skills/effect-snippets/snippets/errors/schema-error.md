---
title: "Schema.Error"
when: "Define a schema-backed error class that does not need a `_tag` field."
tags:
  - "error"
  - "Schema.Error"
source:
  - "ai-docs/src/01_effect/05_resources/10_acquire-release.ts"
  - "packages/effect/src/Schema.ts"
---

# Schema.Error

```typescript
import { Schema } from "effect"

export class SmtpError extends Schema.Error<SmtpError>("SmtpError")({
  cause: Schema.Defect()
}) {}
```

Use `Schema.TaggedError` when callers recover by tag. Use `Schema.Error` for a schema-backed error without a tag discriminator.
