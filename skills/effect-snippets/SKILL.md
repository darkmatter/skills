---
name: effect-snippets
description: 'Searchable Effect 4 snippet library for idiomatic call shapes: Effect.gen and Effect.fn, tagged errors, Context.Service and Layer, Schema, Config, Scope, Stream, Schedule, and @effect/vitest. Use when writing or reviewing Effect TypeScript and you need a short, version-matched example. Implementation policy stays in effect-typescript.'
---

# Effect snippets

Short Effect 4 examples distilled from the pinned upstream reference at
`skills/effect-typescript/reference/effect` (`effect@4.2.1`). Each file is one
API or pattern, with front matter an agent can grep.

Use [effect-typescript](../effect-typescript/SKILL.md) for service, error, and
Layer design. Use this skill when the call shape itself is the question.

## When to load

- You are writing or reviewing Effect 4 TypeScript and need the idiomatic API.
- An Effect 3 name is tempting (`Context.Tag`, `Effect.catchAll`, `Either`,
  `Schema.decodeUnknown`, `Effect.fork`).
- You want a small example before opening the upstream source.

## When not to load

- Stack, package versions, or persistence: [darkmatter-ts-toolchain](../darkmatter-ts-toolchain/SKILL.md).
- How to design a service, adapter, or test: [effect-typescript](../effect-typescript/SKILL.md).
- Deploy: [alchemy](../alchemy/SKILL.md).

## Search

Start with [INDEX.md](INDEX.md). Then grep front matter or run the index script.

```bash
# Front matter: when to reach for a snippet, plus tags
rg -n --glob 'snippets/**/*.md' '^when:|^tags:|^title:' skills/effect-snippets

# Intent search across the collection
rg -n -i 'retry|catchTag|fromJsonString' skills/effect-snippets/snippets

# Scripted list or search
bun skills/effect-snippets/scripts/index.ts list
bun skills/effect-snippets/scripts/index.ts search "schema json"
```

Each snippet file has YAML front matter:

- `title` — API or pattern name
- `when` — one line saying when to reach for it
- `tags` — grep keys
- `source` — path(s) under the Effect submodule

The body is a minimal example plus a short note on the pitfall it replaces.

If the submodule is missing:

```bash
git submodule update --init skills/effect-typescript/reference/effect
```

Regenerate the index after adding or editing snippets:

```bash
bun skills/effect-snippets/scripts/index.ts write
bun skills/effect-snippets/scripts/index.ts check
```

## Layout

```
skills/effect-snippets/
  SKILL.md
  INDEX.md
  scripts/index.ts
  snippets/
    core/           Effect.gen, Effect.fn, constructors, running
    errors/         Schema.TaggedError, catchTag, reasons
    services/       Context.Service, Layer, ManagedRuntime
    schema/         Struct, Class, checks, JSON
    config/         Config and ConfigProvider
    resources/      acquireRelease, Scope, LayerMap
    concurrency/    Fiber, Queue, PubSub, Stream, Ref
    schedule/       retry and repeat
    testing/        @effect/vitest and TestClock
    platform-bun/   BunRuntime, FileSystem, BunServices
    match/          Match
    stdlib/         Option, Result, DateTime, Cache, HttpClient, SQL, CLI
```
