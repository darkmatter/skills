---
title: "Schema.TaggedError"
when: "Define a typed, yieldable domain error with a `_tag` discriminator."
tags:
  - "error"
  - "TaggedError"
  - "schema"
source:
  - "ai-docs/src/01_effect/04_errors/01_error-handling.ts"
  - "packages/effect/src/Schema.ts"
---

# Schema.TaggedError

```typescript
import { Schema } from "effect"

export class ParseError extends Schema.TaggedError<ParseError>()("ParseError", {
  input: Schema.String,
  message: Schema.String
}) {}
```

Prefer `Schema.TaggedError` over `Data.TaggedError` or a plain `Error` subclass so the error is yieldable and schema-backed.
