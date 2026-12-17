# 0019 — Database model layout

- **Status:** accepted
- **Date:** 2026-12-11
- **Deciders:** Project owner who requested this standard

## Context

Several domains may share a table. Separate definitions can drift and make
schema ownership unclear.

## Decision

Group hand-authored table models in one directory or module per database.
Give each non-join table its own PascalCase model file. Define each join
table exactly once, in the model file for one of the tables it connects.

This convention excludes domain schemas and tool-generated code. Do not
migrate unrelated models. The `database-design` skill owns the procedure
for applying this convention.

## Consequences

Each table has one authoritative model across domains. Readers may need to
check both related model files to find a join table.

## Alternatives considered

Per-domain table models obscure ownership of shared tables. A single schema
file groups unrelated tables and makes changes harder to review.
