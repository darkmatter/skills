---
title: "Layer.provide"
when: "Feed one Layer into another and hide the dependency from the output."
tags:
  - "layer"
  - "provide"
source:
  - "ai-docs/src/01_effect/03_services/20_layer-composition.ts"
---

# Layer.provide

```typescript
import { Context, Effect, Layer } from "effect"

class Sql extends Context.Service<Sql, { readonly url: string }>()("app/Sql") {}
class Repo extends Context.Service<Repo, { readonly ready: true }>()("app/Repo") {}

const SqlLive = Layer.succeed(Sql, { url: "postgres://localhost/app" })
const RepoNoDeps = Layer.effect(
  Repo,
  Effect.gen(function* () {
    yield* Sql
    return Repo.of({ ready: true })
  })
)

export const RepoLive = RepoNoDeps.pipe(Layer.provide(SqlLive))
```

`Layer.provide` exposes only the outer service. Use `Layer.provideMerge` when callers still need the dependency.
