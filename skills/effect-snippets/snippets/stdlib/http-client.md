---
title: "HttpClient"
when: "Call an HTTP API with a schema-decoded response body."
tags:
  - "http"
  - "HttpClient"
  - "schema"
source:
  - "ai-docs/src/50_http-client/10_basics.ts"
---

# HttpClient

```typescript
import { Effect, Schema } from "effect"
import { FetchHttpClient, HttpClient, HttpClientResponse } from "effect/http"

const Todo = Schema.Struct({
  id: Schema.Int,
  title: Schema.String
})

export const getTodo = (id: number) =>
  Effect.gen(function* () {
    const client = (yield* HttpClient.HttpClient).pipe(HttpClient.filterStatusOk)
    const response = yield* client.get(`https://example.test/todos/${id}`)
    return yield* HttpClientResponse.schemaBodyJson(Todo)(response)
  }).pipe(Effect.provide(FetchHttpClient.layer))
```

Decode the body with Schema. Filter status and map transport errors at the client boundary.
