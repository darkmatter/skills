---
title: "Yield a service"
when: "Read a service from the Effect environment inside gen or fn."
tags:
  - "service"
  - "yield"
  - "environment"
source:
  - "ai-docs/src/01_effect/03_services/01_service.ts"
---

# Yield a service

```typescript
import { Context, Effect } from "effect"

class Database extends Context.Service<Database, {
  query(sql: string): Effect.Effect<Array<unknown>>
}>()("myapp/db/Database") {}

export const load = Effect.gen(function* () {
  const db = yield* Database
  return yield* db.query("SELECT 1")
})
```

Yield the service class itself. Do not thread the implementation through function arguments.
