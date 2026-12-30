---
title: "Schema.Class"
when: "Define a domain model that is both a validator and a class."
tags:
  - "schema"
  - "class"
  - "model"
source:
  - "ai-docs/src/01_effect/02_schema/10_schema-basics.ts"
---

# Schema.Class

```typescript
import { Schema } from "effect"

export class User extends Schema.Class<User>("path/to/module/User")({
  id: Schema.Int,
  name: Schema.NonEmptyString,
  email: Schema.String,
  role: Schema.Literals(["admin", "member"])
}) {}
```

Construct instances only from valid data. Use `typeof User.Type` when you need the decoded type.
