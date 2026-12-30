---
title: "BunRuntime.runMain"
when: "Run a Bun process entrypoint with signal handling and shutdown."
tags:
  - "bun"
  - "runMain"
  - "entrypoint"
source:
  - "ai-docs/src/01_effect/06_running/10_run-main.ts"
  - "packages/platform/bun/src/BunRuntime.ts"
---

# BunRuntime.runMain

```typescript
import { BunRuntime } from "@effect/platform-bun"
import { Effect, Layer } from "effect"

const Worker = Layer.effectDiscard(Effect.logInfo("Starting worker..."))

BunRuntime.runMain(Layer.launch(Worker), {
  disableErrorReporting: true
})
```

Use `BunRuntime.runMain` for Bun entrypoints. It installs SIGINT and SIGTERM handlers and interrupts running fibers.
