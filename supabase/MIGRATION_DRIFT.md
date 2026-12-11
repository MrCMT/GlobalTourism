# Supabase migration alignment — current status

**Updated:** 11 December 2026  
**Project:** `sxjtwgwcxusxebweapod`  
**Branch:** `feat/kenya-spectacle-bookings-payments`

The prior migration counts in this file are historical and superseded. Use the version-by-version comparison in [the duplicate, dependency and canonical register](../docs/AFRICA_SPECTACLE_DUPLICATE_DEPENDENCY_AND_CANONICAL_REGISTER_2026-12-11.md).

## Current verified comparison

- Live migration-history records: **86**.
- Active SQL migration files on the branch: **54**.
- Exact matching versions: **41**.
- Live versions with no matching active SQL file: **45**.
- Active repository migration files not recorded as applied live: **13**.
- Archived legacy SQL files: **10**.

The new browser-role privilege hardening migration `20261211173255_revoke_unsafe_public_browser_table_privileges` is applied and source-controlled.

## Mandatory operating restrictions

- Do not run `supabase db push` or replay migrations against an empty database.
- Do not run remote migration repair or mark versions applied to make lists appear aligned.
- Do not apply the 13 unrecorded repository migrations blindly.
- Do not reconstruct missing historical SQL from migration names.
- Recover original SQL from trusted repository history or backup, or prepare and validate a schema-only baseline in a separate recovery branch.
- Default privileges for future tables remain over-broad; resolve using a privileged `supabase_admin` session before adding public tables.

## Reconciliation acceptance

1. Account for all 86 live versions and all 54 active files.
2. Recover/validate missing SQL or approve a schema-only baseline.
3. Inspect the 13 unrecorded files individually against the live schema.
4. Build and test from an empty disposable PostgreSQL/Supabase database.
5. Compare tables, views, functions, triggers, constraints, indexes, grants, RLS policies and storage policies.
6. Take a verified backup before any remote migration-history operation.
7. Only perform remote history reconciliation after explicit approval and baseline validation.

No migration replay or remote history repair was performed.
