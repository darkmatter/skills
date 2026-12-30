---
title: "Layer.provideMerge"
when: "Provide a dependency Layer and keep both the outer service and the dependency."
tags:
  - "layer"
  - "provideMerge"
source:
  - "ai-docs/src/01_effect/03_services/20_layer-composition.ts"
  - "ai-docs/src/09_testing/20_layer-tests.ts"
---

# Layer.provideMerge

```typescript
import { Context, Effect, Layer } from "effect"

class Sql extends Context.Service<Sql, { readonly url: string }>()("app/Sql") {}
class Repo extends Context.Service<Repo, { readonly ready: true }>()("app/Repo") {}

const SqlLive = Layer.succeed(Sql, { url: "postgres://localhost/app" })
const RepoNoDeps = Layer.effect(
  Repo,
  Effect.map(Sql, () => Repo.of({ ready: true }))
)

export const RepoAndSql = RepoNoDeps.pipe(Layer.provideMerge(SqlLive))
```

Tests often use `provideMerge` so assertions can still reach the test dependency.
