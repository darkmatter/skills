---
title: "Command.make"
when: "Define a typed CLI command with arguments and flags."
tags:
  - "cli"
  - "command"
  - "flag"
source:
  - "ai-docs/src/70_cli/10_basics.ts"
---

# Command.make

```typescript
import { Effect } from "effect"
import { Argument, Command, Flag } from "effect/cli"

export const create = Command.make(
  "create",
  {
    title: Argument.String("title"),
    priority: Flag.Literals("priority", ["low", "normal", "high"]).pipe(
      Flag.withDefault("normal")
    )
  },
  Effect.fn(function* ({ title, priority }) {
    yield* Effect.log(`Created ${title} with ${priority} priority`)
  })
)
```

Parse and validate flags at the CLI edge. Darkmatter apps still load named config files for runtime settings.
