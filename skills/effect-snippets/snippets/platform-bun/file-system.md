---
title: "BunFileSystem.layer"
when: "Provide Effect FileSystem operations on Bun."
tags:
  - "bun"
  - "FileSystem"
  - "filesystem"
source:
  - "packages/platform/bun/src/BunFileSystem.ts"
  - "packages/effect/src/FileSystem.ts"
---

# BunFileSystem.layer

```typescript
import { BunFileSystem } from "@effect/platform-bun"
import { Effect, FileSystem } from "effect"

export const readConfig = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem
  return yield* fs.readFileString("./config.json")
}).pipe(Effect.provide(BunFileSystem.layer))
```

Depend on `FileSystem.FileSystem` in domain code. Provide `BunFileSystem.layer` at the Bun edge.
