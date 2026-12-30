---
title: "ChildProcessSpawner"
when: "Run a child process and collect its output as an Effect."
tags:
  - "process"
  - "child"
  - "spawn"
source:
  - "ai-docs/src/60_child-process/10_working-with-child-processes.ts"
---

# ChildProcessSpawner

```typescript
import { Effect, String } from "effect"
import { ChildProcess, ChildProcessSpawner } from "effect/process"

export const nodeVersion = Effect.gen(function* () {
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner
  const output = yield* spawner.string(ChildProcess.make("node", ["--version"]))
  return String.trim(output)
})
```

Provide the platform spawner layer at the edge. Map process failures to a tagged error in the adapter.
