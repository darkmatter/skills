---
title: "Schema.Literals"
when: "Restrict a value to a fixed set of literals."
tags:
  - "schema"
  - "literals"
  - "union"
source:
  - "ai-docs/src/01_effect/02_schema/10_schema-basics.ts"
  - "packages/effect/src/Schema.ts"
---

# Schema.Literals

```typescript
import { Schema } from "effect"

export const Role = Schema.Literals(["admin", "member"])
```

Prefer `Schema.Literals` over a handwritten string union plus a runtime includes check.
