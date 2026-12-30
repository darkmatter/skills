---
title: "OtlpTracer.layer"
when: "Export traces and logs with the Effect observability modules."
tags:
  - "otlp"
  - "tracing"
  - "observability"
source:
  - "ai-docs/src/08_observability/20_otlp-tracing.ts"
---

# OtlpTracer.layer

```typescript
import { Layer } from "effect"
import { FetchHttpClient } from "effect/http"
import { OtlpLogger, OtlpSerialization, OtlpTracer } from "effect/observability"

const tracing = OtlpTracer.layer({
  url: "http://localhost:4318/v1/traces",
  resource: { serviceName: "checkout-api" }
})
const logging = OtlpLogger.layer({
  url: "http://localhost:4318/v1/logs",
  resource: { serviceName: "checkout-api" }
})

export const ObservabilityLayer = Layer.merge(tracing, logging).pipe(
  Layer.provide(OtlpSerialization.layerJson),
  Layer.provide(FetchHttpClient.layer)
)
```

Provide the serializer and HttpClient to the OTLP layers. Keep this composition at the application edge.
