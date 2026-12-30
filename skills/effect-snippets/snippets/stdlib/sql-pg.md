---
title: "PgClient.layerConfig"
when: "Provide a Postgres SqlClient from Config."
tags:
  - "sql"
  - "postgres"
  - "PgClient"
source:
  - "ai-docs/src/01_effect/03_services/20_layer-composition.ts"
  - "packages/sql/pg/src/PgClient.ts"
---

# PgClient.layerConfig

```typescript
import { PgClient } from "@effect/sql-pg"
import { Config } from "effect"

export const SqlLive = PgClient.layerConfig({
  url: Config.Redacted("DATABASE_URL")
})
```

Keep SQL and row decoding in the adapter. Domain services depend on the repository, not on `PgClient` directly.
