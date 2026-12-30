---
title: "layer shared tests"
when: "Share one test Layer across a block of it.effect tests."
tags:
  - "test"
  - "layer"
  - "vitest"
source:
  - "ai-docs/src/09_testing/20_layer-tests.ts"
  - "packages/vitest/src/index.ts"
---

# layer shared tests

```typescript
import { assert, layer } from "@effect/vitest"
import { Context, Effect, Layer } from "effect"

class TodoRepo extends Context.Service<TodoRepo, {
  readonly list: Effect.Effect<ReadonlyArray<string>>
}>()("app/TodoRepo") {}

const TodoRepoTest = Layer.succeed(TodoRepo, TodoRepo.of({
  list: Effect.succeed([])
}))

layer(TodoRepoTest)("TodoRepo", (it) => {
  it.effect("starts empty", () =>
    Effect.gen(function* () {
      const repo = yield* TodoRepo
      assert.strictEqual((yield* repo.list).length, 0)
    }))
})
```

`layer(...)` builds the Layer once for the block and tears it down afterwards. Provide a per-test Layer with `Effect.provide` when tests must not share state.
