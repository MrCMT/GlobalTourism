# Live Supabase database recovery runbook

**Project:** `sxjtwgwcxusxebweapod`  
**Repository branch:** `feat/kenya-spectacle-bookings-payments`  
**Database engine:** PostgreSQL 17.12  
**Updated:** 11 December 2026

## Current migration status

Use [the canonical dependency register](../docs/AFRICA_SPECTACLE_DUPLICATE_DEPENDENCY_AND_CANONICAL_REGISTER_2026-12-11.md) for the full version-by-version list.

- Live migration-history records: **86**.
- Active SQL files in the branch: **54**.
- Versions matched: **41**.
- Live versions missing source SQL: **45**.
- Active repository SQL files not recorded as applied: **13**.
- Browser-role privilege hardening migration `20261211173255` is applied and source-controlled.

**Do not run `supabase db push`, `supabase db reset --remote`, `supabase migration repair`, or replay the current active folder against an empty database.** Do not apply the 13 unrecorded files blindly.

## Recovery principles

- Recover the original 45 missing SQL files from trusted Git history or a verified database backup, or create a schema-only baseline in a dedicated recovery branch.
- Review each of the 13 unrecorded repository migrations individually against the live schema.
- Keep production data, Auth user exports, passwords, service-role keys and secret keys out of Git and chat.
- Do not change remote migration metadata until a complete baseline has been built and tested against an empty disposable Supabase/PostgreSQL environment.
- Take a verified backup before any remote migration-history operation.
- Future public-table default privileges remain too broad and require a privileged `supabase_admin` session to correct.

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
- Browser-role dangerous privileges on existing public tables: revoked and verified.
- Default privileges for future public tables: **not resolved**; current migration executor lacks authority to alter them.
- Migration-source reconciliation: **not resolved** (45 missing SQL sources; 13 unrecorded active files).
- Schema-only export: not confirmed.
- Reproducible baseline: not created.
- Remote migration-history repair: not performed.
- Production data: unchanged by migration-history recovery.
