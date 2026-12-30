---
title: "Provide a test Layer"
when: "Run one test against a replacement service implementation."
tags:
  - "test"
  - "provide"
  - "layer"
source:
  - "ai-docs/src/09_testing/20_layer-tests.ts"
---

# Provide a test Layer

```typescript
import { assert, it } from "@effect/vitest"
import { Context, Effect, Layer } from "effect"

class TodoService extends Context.Service<TodoService, {
  readonly titles: Effect.Effect<ReadonlyArray<string>>
}>()("app/TodoService") {}

const TodoServiceTest = Layer.succeed(TodoService, TodoService.of({
  titles: Effect.succeed(["Review docs"])
}))

it.effect("reads titles from the test layer", () =>
  Effect.gen(function* () {
    const service = yield* TodoService
    const titles = yield* service.titles
    assert.isTrue(titles.includes("Review docs"))
  }).pipe(Effect.provide(TodoServiceTest)))
```

Provide the test Layer to the public operation. Do not mock modules.
