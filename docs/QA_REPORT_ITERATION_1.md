# AFRICA SPECTACLE — QA Report (implementation iteration 1)

**Date:** 4 December 2026  
**Branch:** `feat/africa-spectacle-end-to-end`  
**Pull request:** #2 (draft)  
**Scope:** public participation intake, staff review queue, initial privacy/terms pages and database controls.

## Automated repository checks

Latest GitHub Actions run: `47408057769` — **success**.

| Check | Result |
|---|---|
| Dependency installation (`npm ci`) | Pass |
| TypeScript typecheck | Pass |
| ESLint | Pass |
| Vite production build | Pass |

This confirms compilation, lint and production bundling. It does not by itself prove browser-level form submission or end-to-end behaviour.

## Supabase implementation checks

- Project is active and healthy.
- Added `public.public_intake_applications` with application types visitor, partner, sponsor, media and institution.
- Added `public.public_intake_rate_limits` for hashed-IP rate limiting.
- Added validated expected group size (1–1,000) for visitor and institutional applications.
- Public intake Edge Function is ACTIVE at version 3.
- RLS is enabled on both new tables.
- Anonymous SELECT and INSERT privileges are absent on both tables.
- Authenticated users have SELECT on the applications table, but RLS limits visible records by staff role and application type.
- Authenticated table-wide UPDATE is absent; UPDATE is granted only for status, review notes, reviewer, review time and update timestamp.
- The server-side service role has the required write permissions.
- New Edge Function `public-interest-intake` is ACTIVE at version 2, with JWT verification disabled because it is a public intake endpoint and performs its own validation.
- No test or applicant records have been inserted; both new tables currently contain zero rows.

## Dependency audit result

A compatible npm remediation run (`47409278322`) updated the lockfile and passed typecheck, lint, production build and a zero-critical audit gate. The post-fix audit reported **12 remaining advisories: 2 low, 9 moderate and 1 high; 0 critical**. Continue remediation before production release.

## Security and operational boundaries

- No SMTP settings were changed.
- No external email delivery was initiated.
- No payment provider was configured or called.
- No live payment was collected.
- Existing registrations, simulated payment records, user accounts and unrelated project records were not modified.
- Existing RLS policies were not disabled.
- The service-role key is used only inside the Edge Function environment and is not placed in the browser application.

## Known release blockers and unverified checks

1. **Live browser submission:** not yet executed from a browser in this environment. Must verify a valid test submission, returned reference, database record and private staff visibility; then delete the test record.
2. **Negative API tests:** malformed JSON, invalid pathway, invalid email, missing consent, oversized payload, honeypot and rate-limit response need live HTTP tests.
3. **Role matrix:** test each actual account, including cross-category access denial and organisation scoping. UI role checks are not a substitute for RLS verification.
4. **Privacy governance:** organiser's final legal identity, postal address, controller/processor responsibilities, cross-border transfer safeguards and formal retention schedule require approval before public launch.
5. **Authentication security:** Supabase reports leaked-password protection disabled. Enable it in Auth security settings and re-run advisors before public launch.
6. **Dependency security:** CI reports 14 npm advisories (1 low, 4 moderate, 8 high, 1 critical), with compatible fixes indicated. Remediate and re-run the dependency audit before public launch.
7. **Accessibility and responsive QA:** keyboard, screen-reader, contrast, mobile, tablet and desktop browser checks remain outstanding.
8. **Public preview:** no hosted preview URL has been deployed. The branch can be run locally on port 3000 using the repository instructions.
9. **Admin scope:** the current admin page covers the five application queues only. The broader event, venue, content, broadcast, provider, impact and operational administration modules remain to be implemented.
10. **Rate-limit retention:** hashed-IP rate-limit rows need a documented retention/cleanup job before production scale.

## Iteration 1 acceptance result

- Repository build gates: **4/4 pass**.
- Compatible dependency update validation: **typecheck, lint, build and zero-critical gate pass**.
- Supabase permission checks: **pass for the inspected table and column grants**.
- Live browser and role-based end-to-end tests: **not yet run**.
- Overall programme completion: **not 99%**. This iteration completes a foundation for the five-pathway intake workflow, not the full event platform.

## Next iteration

1. Execute live HTTP tests against the deployed Edge Function and clean all QA records.
2. Test the admin queue with the existing super-admin account and each authorised staff role.
3. Add repeatable browser tests and accessibility checks.
4. Remediate dependency and Auth security findings.
5. Continue with event operations, venue, partner verification, broadcast, migration intelligence, marketplace and impact work packages.
