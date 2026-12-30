---
title: "BunServices.layer"
when: "Provide Bun filesystem, path, stdio, terminal, and child-process services together."
tags:
  - "bun"
  - "BunServices"
  - "platform"
source:
  - "packages/platform/bun/src/BunServices.ts"
---

# BunServices.layer

```typescript
import { BunRuntime, BunServices } from "@effect/platform-bun"
import { Effect } from "effect"

const program = Effect.log("ready").pipe(
  Effect.provide(BunServices.layer)
)

BunRuntime.runMain(program)
```

Use the aggregate layer when a Bun program needs the standard platform services. Provide a narrower layer when only FileSystem is required.
