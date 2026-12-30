---
title: "Option"
when: "Represent a present or absent value without using null checks everywhere."
tags:
  - "option"
  - "none"
  - "some"
source:
  - "packages/effect/src/Option.ts"
  - "ai-docs/src/07_datetime/10_creating-and-formatting.ts"
---

# Option

```typescript
import { Option } from "effect"

const headers = new Map<string, string>([["x-request-id", "req_1"]])
const parsed = Option.fromNullishOr(headers.get("x-workspace-id"))

export const workspaceId = Option.match(parsed, {
  onNone: () => "missing",
  onSome: (value) => value
})
```

Use `Option.fromNullishOr` for `null` or `undefined`. Convert to an Effect with `Effect.fromNullishOr` when absence is a failure.
