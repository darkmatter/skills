---
title: "it.effect"
when: "Run an Effect test with @effect/vitest and assert helpers."
tags:
  - "test"
  - "vitest"
  - "it.effect"
source:
  - "ai-docs/src/09_testing/10_effect-tests.ts"
  - "packages/vitest/src/index.ts"
---

# it.effect

```typescript
import { assert, describe, it } from "@effect/vitest"
import { Effect } from "effect"

describe("users", () => {
  it.effect("uppercases names", () =>
    Effect.gen(function* () {
      const upper = ["ada", "lin"].map((name) => name.toUpperCase())
      assert.deepStrictEqual(upper, ["ADA", "LIN"])
    }))
})
```

Return the Effect from `it.effect`. Use `assert` from `@effect/vitest`. Do not run the Effect with `Effect.runPromise` inside the test.
