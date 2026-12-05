# Post-merge verification update — 5 December 2026

This update supersedes the baseline statements in `POST_MERGE_QUALITY_PROGRAMME.md` where they describe the two RLS-without-policy findings as still open.

## Supabase change completed

Applied migration `20261205175156_explicit_deny_policies_for_internal_tables` to project `sxjtwgwcxusxebweapod`.

Two explicit deny-all policies were added:

- `public.public_intake_rate_limits`: `FOR ALL TO anon, authenticated USING (false) WITH CHECK (false)`
- `private.payment_webhook_events`: `FOR ALL TO anon, authenticated USING (false) WITH CHECK (false)`

These policies explicitly deny browser/client roles. They do not grant access and do not disable RLS. The public intake Edge Function continues to use its server-side service-role credential for the rate-limit table.

## Verification result

Immediately after migration:
- The two expected policies appeared in `pg_policies` with `roles={anon,authenticated}`, `cmd=ALL`, `qual=false`, `with_check=false`.
- Supabase security advisor no longer reports `rls_enabled_no_policy`.
- The only remaining security warning returned by the security check is `auth_leaked_password_protection` (disabled).

## Remaining security work

- Enable leaked-password protection in Supabase Auth settings. This setting is not exposed by the available Supabase database tools; it requires the Auth dashboard/configuration surface.
- Re-review the Edge Function's non-atomic rate-limit count/insert logic and harden request-body size enforcement. No production function replacement was made in this tranche because a safe change requires an executable positive/negative HTTP test harness.
- Review the 12 unindexed foreign keys against actual query patterns before adding indexes.
- Perform authenticated role-by-role RLS tests after the missing staff identities are legitimately invited.

## What has not been tested

No live HTTP submission was sent to the public-interest Edge Function. No staff invitation was sent. No SMTP email or payment was activated. No browser interaction or mobile screenshot validation was performed. No existing application, registration, payment or user data was modified.

## Image implementation

The draft visual-storytelling work uses temporary Pexels editorial URLs. Source pages and creator credits are recorded in `TEMPORARY_IMAGE_CREDITS.md`. The image URLs still require visual/browser delivery verification before merge. Replace them with commissioned or owned assets before final campaign launch.
