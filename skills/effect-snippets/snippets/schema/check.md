---
title: "Schema.check"
when: "Add a runtime constraint such as minimum length or a numeric bound."
tags:
  - "schema"
  - "check"
  - "filter"
  - "validation"
source:
  - "packages/effect/SCHEMA.md"
  - "packages/effect/src/Schema.ts"
  - "ai-docs/src/70_cli/10_basics.ts"
---

# Schema.check

```typescript
import { Schema } from "effect"

export const Email = Schema.String.pipe(
  Schema.check(Schema.isPattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, {
    message: "Expected a valid email address"
  }))
)

export const ShortName = Schema.String.check(Schema.isMinLength(3))
```

Use Schema checks instead of hand-written predicates. Built-in schemas such as `Schema.NonEmptyString` already include common checks.
