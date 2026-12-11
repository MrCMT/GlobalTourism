# Supabase migration alignment — current status

**Updated:** 11 December 2026  
**Project:** `sxjtwgwcxusxebweapod`  
**Branch:** `feat/kenya-spectacle-bookings-payments`

Use the [canonical dependency and migration register](../docs/AFRICA_SPECTACLE_DUPLICATE_DEPENDENCY_AND_CANONICAL_REGISTER_2026-12-11.md) for the full version map and the 33 missing-source names.

## Verified comparison

- Live migration-history records: **87**.
- Active SQL migration files: **55**.
- Exact version matches: **42**.
- Active migration names present in live history: **55/55**.
- Timestamp-only mismatches: **13** (same migration names, different version values).
- Live migration names without active SQL source: **33**.
- Archived legacy SQL files: **10**.
- No active repository migration name is absent from live history.

The earlier count of 13 active files “not recorded as applied” was based on timestamp-only comparison and is withdrawn. The matching live names are not a byte-level proof of source equivalence; key schema features were checked directly.

## Privilege defaults

- Existing public-table browser-role privilege hardening remains applied and verified.
- Defaults owned by `postgres` were corrected by migration `20261211182233_revoke_postgres_owned_public_default_browser_privileges`; public table, sequence and function defaults no longer grant to `PUBLIC`, `anon` or `authenticated`.
- Defaults owned by `supabase_admin` remain broad. The connected SQL session is `postgres`, is not a superuser, and cannot assume `supabase_admin`. Resolve through a project-owner/supabase_admin SQL Editor session before creating objects under that owner.

## Mandatory operating restrictions

- Do not run `supabase db push`, replay migrations against an empty database, or run remote migration repair.
- Do not mark versions applied merely to align timestamp values.
- Do not apply the 13 timestamp-mismatched source files again; their migration names already exist in live history.
- Do not reconstruct the 33 missing historical SQL files from migration names.
- Recover original SQL from trusted repository history/backups or prepare a verified schema-only baseline in a separate recovery branch.
- No remote migration-history repair until a clean disposable build, full schema/security comparison and verified backup are complete.

## Reconciliation acceptance

1. Account for all 87 live versions and all 55 active files by version and migration name.
2. Resolve the 13 timestamp-only differences through an evidence-based source-to-live map; do not rewrite history solely to remove timestamp differences.
3. Recover the 33 missing sources or approve a schema-only baseline.
4. Inspect tables, columns, views, functions, triggers, constraints, indexes, grants, RLS policies, storage policies and extensions.
5. Build and test from an empty disposable PostgreSQL/Supabase database.
6. Take a verified backup before any remote migration-history operation.
7. Only perform remote history reconciliation after explicit approval and baseline validation.

No migration replay or remote history repair was performed.
