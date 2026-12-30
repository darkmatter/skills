---
title: "Effect.gen"
when: "Write sequential Effect code with yield* instead of nested combinators."
tags:
  - "effect"
  - "gen"
  - "generator"
  - "yield"
source:
  - "ai-docs/src/01_effect/01_basics/01_effect-gen.ts"
---

# Effect.gen

```typescript
import { Effect, Schema } from "effect"

class FileProcessingError extends Schema.TaggedError<FileProcessingError>()("FileProcessingError", {
  message: Schema.String
}) {}

const program = Effect.gen(function* () {
  yield* Effect.log("Reading file...")
  return yield* new FileProcessingError({ message: "Failed to read the file" })
}).pipe(
  Effect.catch((error) => Effect.logError(`An error occurred: ${error}`))
)
```

Return `yield*` when raising a tagged error so TypeScript treats the rest of the generator as unreachable. Prefer this over a function that only wraps and returns `Effect.gen`.
