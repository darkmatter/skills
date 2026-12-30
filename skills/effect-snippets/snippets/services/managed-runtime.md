---
title: "ManagedRuntime.make"
when: "Run Effects from a non-Effect host while keeping one Layer alive."
tags:
  - "ManagedRuntime"
  - "runtime"
  - "integration"
source:
  - "ai-docs/src/04_integration/10_managed-runtime.ts"
  - "packages/effect/src/ManagedRuntime.ts"
---

# ManagedRuntime.make

```typescript
import { Context, Effect, Layer, ManagedRuntime } from "effect"

class TodoRepo extends Context.Service<TodoRepo, {
  readonly getAll: Effect.Effect<ReadonlyArray<string>>
}>()("app/TodoRepo") {}

const TodoRepoLive = Layer.succeed(TodoRepo, TodoRepo.of({
  getAll: Effect.succeed(["one"])
}))

export const runtime = ManagedRuntime.make(TodoRepoLive)

export const todos = runtime.runPromise(
  TodoRepo.use((repo) => repo.getAll)
)
```

Build one runtime from the application Layer. Dispose it on shutdown. Do not call `Effect.runPromise` inside handlers that already have a runtime.
