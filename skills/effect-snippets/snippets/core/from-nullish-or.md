---
title: "Effect.fromNullishOr"
when: "Turn a nullable value into an Effect that fails when the value is null or undefined."
tags:
  - "effect"
  - "null"
  - "undefined"
  - "option"
source:
  - "ai-docs/src/01_effect/01_basics/10_creating-effects.ts"
  - "packages/effect/src/Effect.ts"
---

# Effect.fromNullishOr

```typescript
import { Effect, Schema } from "effect"

class MissingWorkspaceId extends Schema.TaggedError<MissingWorkspaceId>()("MissingWorkspaceId", {}) {}

const requestHeaders = new Map<string, string>([["x-request-id", "req_1"]])

export const workspaceId = Effect.fromNullishOr(requestHeaders.get("x-workspace-id")).pipe(
  Effect.mapError(() => new MissingWorkspaceId())
)
```

The failure is `NoSuchElementError` until you map it. Prefer this over a manual null check that throws.
