# Live database recovery runbook

**Project:** `sxjtwgwcxusxebweapod`  
**Repository branch:** `feat/kenya-spectacle-bookings-payments`  
**Database engine:** PostgreSQL 17.12  
**Last checked:** 10 December 2026

## Why this recovery is necessary

The live project has **53 applied migration-history records**. This branch has **21 active SQL migration files**, all of which are already recorded as applied. The other **32 applied migration versions have no matching SQL file in this branch**.

I also checked the other available GitHub branches. The original SQL for those 32 versions is not present in the available branch histories. The missing files include the original institutional foundation, operational domain, tourism directory, and migration-intelligence schema migrations.

The existing 21-file directory is not a complete fresh-install sequence. Do not try to replay it against an empty database: foundational migrations are missing.

## Non-negotiable safety rules

- Do not run `supabase db push` against the live project while this gap remains.
- Do not run `supabase db reset --remote`.
- Do not mark missing versions as applied merely to make the migration list look aligned.
- Do not invent historical migration SQL from migration names.
- Do not export production table data, Auth users, or personal information as part of this recovery.
- Do not put a database password, service-role key, or secret key into GitHub, a `VITE_` variable, or a chat message.

## Phase A — export a schema-only snapshot

The repository currently has `supabase/migrations/` but no `supabase/config.toml`. Run these steps in a local terminal from the repository root.

### 1. Confirm the current branch

```powershell
git status --short
git branch --show-current
git pull --ff-only origin feat/kenya-spectacle-bookings-payments
```

Expected branch: `feat/kenya-spectacle-bookings-payments`.

### 2. Initialise and link the Supabase CLI

```powershell
npx supabase --version
npx supabase init
npx supabase login
npx supabase link --project-ref sxjtwgwcxusxebweapod
```

The CLI will ask for the database password locally. Enter it in the terminal prompt only; do not send it to ChatGPT or commit it. Docker Desktop must be installed and running because the CLI runs the database dump through a container.

Supabase CLI v3 defaults many database commands to the local stack. Always include `--remote` for this hosted project.

### 3. Verify the remote migration history (read-only)

```powershell
npx supabase migration list --remote
```

Confirm the remote project is `sxjtwgwcxusxebweapod` and that it reports the expected 53 applied versions.

### 4. Export schema only (read-only against the live database)

```powershell
New-Item -ItemType Directory -Force supabase/recovery | Out-Null
npx supabase db dump --remote -f supabase/recovery/live-schema.sql
```

The default `db dump` is schema-only: it does not export table data or custom roles. It excludes Supabase-managed schemas such as `auth` and `storage`, and extension-owned objects. That is intentional for this first snapshot; the project-specific managed-schema customisations are inventoried separately below.

**Do not add `--data-only` or export production data. Do not run `db push`, `db reset`, or `migration repair` yet.**

### 5. Return the export for review

Upload `supabase/recovery/live-schema.sql` here. I will check its object coverage, dependencies, RLS policies, grants, functions, views, constraints, and indexes before preparing a baseline. Do not commit the dump until it has been reviewed.

## Phase B — project-specific managed-schema inventory

The live database has the following customisations that the default schema dump does not include:

### Auth

- Trigger: `auth.users.on_auth_user_created_gkme`
- Action: calls `private.handle_new_user()` after a new Auth user is inserted.
- The function body is in the private application schema; the trigger on the managed Auth table needs a separately reviewed baseline step.

### Storage buckets

| Bucket | Public | Max size |
|---|---:|---:|
| gkme-education-resources | No | 50 MiB |
| gkme-institutional-documents | No | 50 MiB |
| gkme-press-assets | No | 100 MiB |
| gkme-public-media | Yes | 50 MiB |
| gkme-registration-documents | No | 20 MiB |
| gkme-sponsor-documents | No | 50 MiB |
| gkme-supplier-documents | No | 50 MiB |
| gkme-support-attachments | No | 20 MiB |

### Storage object policies

The live project has five custom policies on `storage.objects`:

- Public SELECT only for `gkme-public-media`.
- Staff INSERT and UPDATE on `gkme-public-media`, restricted to the media-management roles.
- Staff SELECT and INSERT on the seven private document buckets, restricted to their authorised operational roles.
- No public read policy on the private document buckets.

These policy definitions have been inspected and will be reconstructed only as part of the verified baseline.

### Extensions and roles

- PostgreSQL is version 17.12.
- Extension inventory was checked against the live project. The actual installed extension set must be captured from the reviewed schema export and local environment; do not enable every extension shown as merely available.
- The live database includes a custom login role named `cosmas`; the managed `pgbouncer` role is also present. No role-only dump will be committed without a separate privilege and secret review.

## Phase C — create and validate a clean baseline

This phase begins only after the schema export has been reviewed.

1. Preserve the current 21 active migration files and 10 archived legacy files in Git history.
2. Build a new baseline in a dedicated recovery branch, using the reviewed schema export and the managed-schema customisations above.
3. Keep production data out of the baseline. Prepare only sanitised reference seed data where required.
4. Test the baseline on a disposable local Supabase stack with PostgreSQL 17 and the required extensions.
5. Verify the expected tables, views, functions, policies, triggers, indexes, foreign keys, storage buckets, and Auth trigger.
6. Confirm the baseline creates the current schema from an empty local database before changing any remote migration-history records.

## Phase D — reconcile remote migration metadata

Only after Phase C passes:

1. Take a fresh database backup.
2. Compare the validated baseline against the live schema one final time.
3. Agree on the migration-history squash plan.
4. Use Supabase migration-history repair to replace the old remote tracking entries with the single verified baseline version. This changes migration metadata, not the live application tables or their data.
5. Run `supabase migration list --remote` and verify local and remote histories match.
6. Create the next schema change as a normal timestamped migration and test it locally before deployment.

**No remote migration-history repair has been performed as part of this runbook.**

## Current completion state

- Live schema inventory: captured through Supabase metadata tools.
- Active migration files: 21.
- Applied remote migration records: 53.
- Missing original SQL files: 32.
- Production data export: not performed.
- Live schema dump: awaiting local CLI export.
- Baseline: not created.
- Remote migration-history repair: not performed.
