---
title: "Context.Reference"
when: "Define a service that has a default value, such as a feature flag."
tags:
  - "service"
  - "Context.Reference"
  - "default"
source:
  - "ai-docs/src/01_effect/03_services/10_reference.ts"
  - "packages/effect/src/Context.ts"
---

# Context.Reference

```typescript
import { Context } from "effect"

export const FeatureFlag = Context.Reference<boolean>("myapp/FeatureFlag", {
  defaultValue: () => false
})
```

Use `Context.Reference` when missing the service should fall back to a default. Use `Context.Service` when the implementation is required.
