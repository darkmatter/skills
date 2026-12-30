---
title: "Context.Service"
when: "Define a required service key and its interface."
tags:
  - "service"
  - "Context.Service"
  - "layer"
source:
  - "ai-docs/src/01_effect/03_services/01_service.ts"
  - "packages/effect/src/Context.ts"
---

# Context.Service

```typescript
import { Context, Effect, Layer, Schema } from "effect"

class DatabaseError extends Schema.TaggedError<DatabaseError>()("DatabaseError", {
  cause: Schema.Defect()
}) {}

export class Database extends Context.Service<Database, {
  query(sql: string): Effect.Effect<Array<unknown>, DatabaseError>
}>()("myapp/db/Database") {
  static readonly layer = Layer.effect(
    Database,
    Effect.gen(function* () {
      const query = Effect.fn("Database.query")(function* (sql: string) {
        yield* Effect.log("Executing SQL query:", sql)
        return [{ id: 1, name: "Alice" }]
      })
      return Database.of({ query })
    })
  )
}
```

Effect 4 services extend `Context.Service`. The identifier should include the package and path. Build instances with `Database.of`.
