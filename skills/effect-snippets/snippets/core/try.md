---
title: "Effect.try"
when: "Wrap synchronous code that may throw and map the cause to a typed error."
tags:
  - "effect"
  - "try"
  - "throw"
  - "json"
source:
  - "ai-docs/src/01_effect/01_basics/10_creating-effects.ts"
  - "packages/effect/src/Effect.ts"
---

# Effect.try

```typescript
import { Effect, Schema } from "effect"

class InvalidPayload extends Schema.TaggedError<InvalidPayload>()("InvalidPayload", {
  input: Schema.String,
  cause: Schema.Defect()
}) {}

export const parsePayload = (input: string) =>
  Effect.try({
    try: () => JSON.parse(input) as { readonly userId: number },
    catch: (cause) => new InvalidPayload({ input, cause })
  })
```

Keep the catch mapper total. Do not rethrow from `catch`; return a typed error instead.
