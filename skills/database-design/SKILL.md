---
name: database-design
description: Use when designing, changing, or reviewing database schemas, table relationships, constraints, indexes, or data migrations.
---

# Database design

## Model stored data

Start with the required reads, writes, and relationships. Prefer schema-as-code: define the desired database schema in version control.

For new, hand-authored table models, follow ADR-0019: keep persistence definitions in one shared `models/` directory or module per database. Keep domain schemas in their owning domains. Give each non-join table its own PascalCase file. Define each join table once, in one connected table’s model file, never in a separate joins file.

Respect existing tooling. Do not migrate unrelated models or hand-edit generated files.

```text
models/
├── Users.ts        # Includes UserRoles
├── Roles.ts        # Includes RolePermissions
└── Permissions.ts
```

Use constraints for rules every write must satisfy, such as unique user–role pairs. Choose indexes for actual filters, joins, and sort orders. Check for existing coverage first.

## Migrate safely

Follow project naming conventions. Otherwise, use a UTC timestamp and a verb-led name: `YYYYMMDDHHmmss_action_target`, e.g. `20261211143000_create_users`.

Check existing records for violations. Backfill and validate before tightening constraints. Plan around locks and active readers and writers. Flag irreversible steps and explain recovery before proceeding.

In a safe, isolated environment, upgrade the previous schema using representative synthetic or sanitized data. Verify preserved records and relationships, expected reads and writes, and rejection of invalid writes. Report remaining risks.

`darkmatter-ts-toolchain` owns TypeScript persistence choices. `when-to-write-tests` owns test decisions.
