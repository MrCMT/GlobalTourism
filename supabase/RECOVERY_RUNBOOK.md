# Live Supabase database recovery runbook

**Project:** `sxjtwgwcxusxebweapod`  
**Repository branch:** `feat/kenya-spectacle-bookings-payments`  
**Database engine:** PostgreSQL 17.12  
**Updated:** 11 December 2026

## Current migration status

- Live migration-history records: **87**.
- Active SQL files in the branch: **55**.
- Exact version matches: **42**.
- Active migration names present in live history: **55/55**.
- Timestamp-only mismatches: **13**.
- Live migration names without active SQL source: **33**.
- Archived legacy SQL files: **10**.

The earlier “13 unrecorded files” count was a timestamp-only false positive. All 13 have same-name live history records; verify schema state and preserve the version mapping. The 33 missing-source migrations remain a genuine recovery gap.

## Privilege defaults

- Browser-role dangerous privileges on existing public tables: revoked and verified.
- Defaults owned by `postgres`: revoked for `PUBLIC`, `anon`, and `authenticated` on public tables, sequences, and functions; applied migration is `20261211182233_revoke_postgres_owned_public_default_browser_privileges`.
- Defaults owned by `supabase_admin`: still broad. The connected SQL session is `postgres`, not a superuser, and cannot assume `supabase_admin`. A project owner must run the following as `supabase_admin` in Supabase SQL Editor and verify the resulting ACLs:

```sql
ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public REVOKE ALL PRIVILEGES ON TABLES FROM PUBLIC, anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public REVOKE ALL PRIVILEGES ON SEQUENCES FROM PUBLIC, anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC, anon, authenticated;
```

## Recovery principles

- Do not run `supabase db push`, `supabase db reset --remote`, `supabase migration repair`, or replay the active folder against an empty database.
- Do not mark versions applied merely to make lists align.
- Recover the 33 original SQL sources from trusted Git history or verified backups, or build a schema-only baseline in a dedicated recovery branch.
- Treat the 13 timestamp-only differences as name-matched entries, not unapplied migrations. Confirm live schema and source intent before any reconciliation.
- Keep production data, Auth user exports, passwords, service-role keys and secret keys out of Git and chat.
- Do not change remote migration metadata until a complete baseline has been built and tested against an empty disposable PostgreSQL/Supabase environment.
- Take a verified backup before any remote migration-history operation.

## Controlled recovery procedure

1. Confirm repository branch and clean working tree locally.
2. Link the Supabase CLI to project `sxjtwgwcxusxebweapod`; enter the database password only in the local terminal prompt.
3. Run `npx supabase migration list --remote` and save the output for comparison.
4. Export a schema-only snapshot using the CLI. Do not export production data.
5. Review tables, views, routines, triggers, policies, grants, indexes, constraints, storage buckets and Auth-managed triggers.
6. Build a baseline in a dedicated recovery branch; preserve existing migration files and legacy archives in Git history.
7. Test the baseline from an empty disposable local database and verify the resulting schema and security posture.
8. Compare the validated baseline with the live project and obtain approval before any remote migration-history repair.
9. Re-run the migration list and database integrity/security checks after reconciliation.

## Completion state

- Live table and migration metadata: inventoried.
- Existing public table browser-role privilege hardening: verified.
- `postgres` future-object defaults: resolved and verified.
- `supabase_admin` future-object defaults: **open; requires privileged project-owner action**.
- Migration name/version mapping: completed; 13 timestamp-only differences documented.
- Missing historical SQL sources: **33 remain unresolved**.
- Schema-only export: not confirmed.
- Reproducible baseline: not created.
- Remote migration-history repair: not performed.
- Legacy tables: retained; no physical retirement.
- Production data: unchanged by migration-source recovery.
