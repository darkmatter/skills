---
title: "Result"
when: "Keep a success or failure as plain data without running an Effect."
tags:
  - "result"
  - "success"
  - "failure"
source:
  - "packages/effect/src/Result.ts"
---

# Result

```typescript
import { Result } from "effect"

export const parsed = Result.succeed(42)
export const failed = Result.fail("bad input")

export const label = Result.isSuccess(parsed) ? parsed.success : "none"
```

Effect 4 uses `Result` for this data type. Use Effect when the computation itself is effectful.
