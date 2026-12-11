# Live Supabase database recovery runbook

**Project:** `sxjtwgwcxusxebweapod`  
**Repository branch:** `feat/kenya-spectacle-bookings-payments`  
**Database engine:** PostgreSQL 17.12  
**Current audit:** 11 December 2026

## Current migration status — read this before any CLI operation

The prior numerical snapshot in this runbook is superseded. The latest direct comparison is recorded in [the duplicate, dependency and canonical register](../docs/AFRICA_SPECTACLE_DUPLICATE_DEPENDENCY_AND_CANONICAL_REGISTER_2026-12-11.md).

- Live migration-history records: **85**.
- Active SQL files in the branch: **53**.
- Versions matched: **40**.
- Live versions missing source SQL: **45**.
- Active repository SQL files not recorded as applied: **13**.
- Archived legacy SQL files: **10**.

**Do not run `supabase db push`, `supabase db reset --remote`, `supabase migration repair`, or replay the current active folder against an empty database.** Do not apply the 13 unrecorded files blindly. Do not recreate missing SQL from names alone.

## Recovery principles

- Recover the original 45 missing SQL files from trusted Git history or a verified database backup, or create a schema-only baseline in a dedicated recovery branch.
- Review each of the 13 unrecorded repository migrations individually against the live schema before deciding whether it is already represented, obsolete, or pending.
- Keep production data, Auth user exports, database passwords, service-role keys and secret keys out of Git and chat.
- Do not change remote migration metadata until a complete baseline has been built and tested against an empty disposable Supabase/PostgreSQL environment.
- Take a verified backup before any remote migration-history operation.

## Controlled recovery procedure

1. Confirm the repository branch and clean working tree locally.
2. Link the Supabase CLI to project `sxjtwgwcxusxebweapod`; enter the database password only in the local terminal prompt.
3. Run `npx supabase migration list --remote` and save the output for comparison.
4. Export a schema-only snapshot using the CLI. Do not export production data.
5. Review tables, views, routines, triggers, policies, grants, indexes, constraints, storage buckets and Auth-managed triggers.
6. Build a baseline in a dedicated recovery branch; preserve existing migration files and legacy archives in Git history.
7. Test the baseline from an empty disposable local database and verify the resulting schema and security posture.
8. Compare the validated baseline with the live project and obtain approval before any remote migration-history repair.
9. Re-run the migration list and database integrity/security checks after reconciliation.

## Project-specific managed objects to include in the reviewed baseline

The existing recovery inventory identified an Auth user-creation trigger calling a private helper and multiple Storage buckets with public/private access distinctions. Re-inventory these live objects from the current project before preparing a baseline; do not assume an older inventory is complete.

## Completion state

- Live table and migration metadata: inventoried.
- Migration-source reconciliation: **not resolved** (45 missing SQL sources; 13 unrecorded active files).
- Schema-only export: not confirmed in this audit.
- Reproducible baseline: not created.
- Remote migration-history repair: not performed.
- Production schema/data: unchanged by this audit.
