# Supabase migration alignment — current status

**Superseded on:** 11 December 2026  
**Project:** `sxjtwgwcxusxebweapod`  
**Branch:** `feat/kenya-spectacle-bookings-payments`

The previous migration counts in this file are historical and are no longer current. Use the live, version-by-version reconciliation in:

[`docs/AFRICA_SPECTACLE_DUPLICATE_DEPENDENCY_AND_CANONICAL_REGISTER_2026-12-11.md`](../docs/AFRICA_SPECTACLE_DUPLICATE_DEPENDENCY_AND_CANONICAL_REGISTER_2026-12-11.md)

## Current verified comparison

- Live Supabase migration-history records: **85**.
- Active SQL migration files on the branch: **53**.
- Exact matching versions: **40**.
- Live versions with no matching active SQL source file: **45**.
- Active repository migration files not recorded as applied live: **13**.
- Archived legacy SQL files: **10**.

The counts above are from a direct comparison of migration version identifiers, not migration names.

## Mandatory operating restrictions

- Do not run `supabase db push` or replay this branch against an empty database.
- Do not run remote migration repair or mark migrations as applied to make the lists appear aligned.
- Do not apply the 13 unrecorded repository migrations blindly.
- Do not reconstruct missing historical SQL from migration names.
- Recover the original SQL from trusted repository history or backup, or prepare and validate a schema-only baseline in a separate recovery branch.
- Keep production data and secrets out of the baseline and Git.

## Reconciliation acceptance

1. Account for all 85 live versions and all 53 active files.
2. Recover/validate missing SQL or approve a schema-only baseline.
3. Inspect the 13 unrecorded files one by one against the live schema.
4. Build and test from an empty disposable PostgreSQL/Supabase database.
5. Compare tables, views, functions, triggers, constraints, indexes, grants, RLS policies and storage policies.
6. Take a verified backup before any remote migration-history operation.
7. Only perform remote history reconciliation after explicit approval and baseline validation.

No remote migration repair or schema replay was performed during the duplicate/dependency audit.
