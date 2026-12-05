# AFRICA SPECTACLE — Post-merge Quality, Security & Visual Storytelling Programme

**Baseline date:** 5 December 2026  
**Repository:** `MrCMT/GlobalTourism`  
**Supabase project:** `sxjtwgwcxusxebweapod`  
**Change branch:** `feat/post-merge-quality-and-visual-storytelling`  
**Release posture:** Controlled QA only. Not production-ready.

## Executive objective

Convert the merged foundation into a dependable, accessible and emotionally compelling public experience. Testing must use explicit test identities and clearly marked synthetic data. Do not alter existing registrations, payments or live applicant records. Keep RLS enabled. Do not send external email, collect money, publish unverified event facts or promise wildlife sightings.

## Live baseline observations

| Area | Observed baseline | Status |
|---|---|---|
| Application pathways | Visitor, partner, sponsor, media and institution are present in the form; the public-interest Edge Function is ACTIVE at version 3 | Implemented; live POST outcomes not yet verified |
| Intake data | 0 rows in `public.public_intake_applications` at baseline | No prior application tests evidenced |
| Staff identity | 1 Auth user and 1 profile; 8 intended staff identities not provisioned | Role-by-role testing blocked |
| Intake read policy | Authenticated SELECT and UPDATE policies are scoped by application category and staff role | Policy definitions inspected; JWT-based access tests pending |
| Rate-limit table | RLS enabled with no direct table policies; Edge Function accesses it using service-role key | Direct access should remain denied; atomic rate-limit logic needs remediation |
| Edge Function | `public-interest-intake` ACTIVE v3; JWT verification disabled intentionally for public submissions | Source reviewed; HTTP positive/negative tests pending |
| Auth security | Leaked-password protection disabled | Warning / release hardening item |
| Database linter | 2 RLS-enabled tables with no policies; 12 unindexed foreign keys | Findings require table-specific review; do not add broad policies blindly |
| Email | No SMTP delivery configured; function explicitly has no email side effect | Disabled |
| Payments | No live payment provider configured; payment webhook events table has no policy | Disabled |
| Hero imagery | Vector artwork is current fallback when no video is configured | Replaced in this branch with a temporary Pexels migration photograph; verify render and remote image availability |
| Visual storytelling | Homepage previously had no photographic storytelling grid | Three temporary Pexels editorial image placements added in this branch |

## Work packages and acceptance gates

### WP-A — Five-pathway live form verification

**Pathways:** visitor, partner, sponsor, media, institution.

For each pathway, execute and record:
1. A valid synthetic submission with unique QA marker and consent.
2. Missing required name/email/organisation/message cases as applicable.
3. Invalid email and country code.
4. Overlong fields and payload larger than 16 KiB.
5. Invalid pathway enum and participant count outside 1–1,000.
6. Consent false.
7. Honeypot populated (neutral response; no database row).
8. Repeated submissions and rate-limit threshold.
9. Network failure / function unavailable handling.
10. Verify successful row, reference code, pending-review status and no public SELECT access.

**Pass criteria:** each valid path returns a unique reference and persists one row; invalid cases return appropriate 4xx responses and persist no applicant row; honeypot does not persist; anonymous reads remain denied; test rows are marked and later removed only after explicit review.

**Current status:** not executed. The available browser integration is read-only in this session; no HTTP POST runner is exposed. Do not claim live submissions have passed.

### WP-B — Staff roles and protected review

Provision accounts only through the supported Auth invitation process after confirming addresses and mailbox ownership. Required test identities:
- super_admin
- platform_steward
- edition_manager
- registration_manager
- partner_manager
- finance_manager
- media_manager
- check-in operator
- scoped partner account

Build a role/category matrix. Test anonymous denial, allowed queue visibility, denied categories, allowed status transitions, forbidden column updates, cross-organisation IDOR attempts and audit attribution. Test that JWT claims refresh after role changes. Do not create fake rows in `auth.users` or rely on user-editable metadata for authorisation.

**Current status:** blocked for all but the existing super-admin identity. No account invitations have been sent.

### WP-C — Browser, mobile, accessibility and performance

Run route smoke tests across all declared public and protected routes. At minimum test 360px, 390px, 768px, 1024px and 1440px viewports. Check keyboard-only operation, visible focus, form labels, error announcement, contrast, reduced motion, image alt text, navigation and deep links. Inspect console/network errors, failed images, layout shifts, large assets and slow-network fallbacks.

**Current status:** automated static checks can be run in CI; visual/browser interaction and screenshot validation remain pending because the connected browser surface is read-only.

### WP-D — Security and database

- Keep RLS enabled on all exposed schemas.
- Keep `public.public_intake_rate_limits` and `private.payment_webhook_events` inaccessible to anon/authenticated clients.
- Review grants and service-role-only use for these tables.
- Replace separate rate-limit count/insert with a single atomic database operation; service-role execution only, fixed search_path, no public execute grants, bounded retention.
- Review all SECURITY DEFINER functions and exposed views.
- Review edge function request-size enforcement for chunked requests, CORS policy, input validation, IP-header trust and log redaction.
- Enable leaked-password protection in Supabase Auth dashboard after checking the setting and its impact.
- Review the 12 unindexed foreign keys and add indexes only where workload and query plans justify them.
- Run Supabase advisors after each database change; run dependency audit and secret scanning.

**Current status:** baseline findings captured; no database changes made in this tranche.

### WP-E — Dependency remediation

1. Re-run `npm audit --json` against the merged lockfile.
2. Review advisory paths, fixed versions and whether affected packages are production or development dependencies.
3. Apply the smallest compatible lockfile update.
4. Run `npm ci`, typecheck, lint, production build and audit again.
5. Keep the remediation isolated and reviewable; avoid major direct dependency upgrades without compatibility checks.

**Current status:** baseline audit document reports 14 advisories from the earlier quality run (1 low, 4 moderate, 8 high, 1 critical). A fresh post-merge audit is pending; do not assume those counts are current.

### WP-F — Visual storytelling and image rights

Temporary images in this branch are linked to the original Pexels source pages. They are illustrative, not AFRICA SPECTACLE event photography. Maintain alt text, responsive crop, lazy loading for below-fold imagery, high-priority hero loading, dark overlays for legible text and reduced motion. Before final campaign use, replace with owned/commissioned photography and video, obtain contributor/model/property releases where needed, retain source and licence evidence, and remove any asset whose licence or context is unclear.

Temporary image register:
- Wildebeest aerial, Maasai Mara — Lloyd Alozie, Pexels, https://www.pexels.com/photo/aerial-view-of-wildebeest-migration-in-maasai-mara-33734692/
- Maasai cultural dance — Shakir Mohamed, Pexels, https://www.pexels.com/photo/vibrant-maasai-tribe-dance-in-kenya-35034041/
- Maasai cultural performance — Shakir Mohamed, Pexels, https://www.pexels.com/photo/masai-tribesmen-performing-traditional-dance-in-kenya-35034071/

### WP-G — Map and migration media

Verify the production map style URL, attribution, token handling, rate limits, mobile usability and graceful fallback. Do not commit provider secrets. Verify video ownership/licence, remove watermarked or typo-containing campaign masters, upload the approved master to the correct storage bucket, verify the object bytes and public delivery, then publish the matching `media_items` record. Do not publish metadata that points to a missing storage object.

### WP-H — Email and payments

Email: verify ownership of `info@africaspectacle.com`, choose a supported provider, configure SPF/DKIM/DMARC, templates, opt-out/consent rules and delivery logs. First use a sandbox or test sink. External sending remains disabled until explicit approval.

Payments: select provider and legal merchant identity, configure sandbox keys only, implement idempotent webhook verification and signed-event storage, test success/failure/refund/replay paths. Keep real collection disabled until terms, fees, settlement, reconciliation and explicit approval are complete.

## Release gates

- **Gate 1 — QA preview:** forms, route checks, image display, build and baseline security review.
- **Gate 2 — Staff pilot:** verified staff identities and role-by-role access tests.
- **Gate 3 — Public-interest release:** privacy, accessibility, error handling, rate limiting and security acceptance.
- **Gate 4 — Commercial release:** approved provider, sandbox results, legal terms and explicit payment activation.
- **Gate 5 — External communications:** verified mailbox, DNS authentication, templates, test sink and explicit sending approval.
- **Gate 6 — Event readiness:** authority approvals, dates, venues, capacity, safety, partner verification, broadcast and wildlife information governance.

## Current tranche deliverables

- Branch created from merged `main`.
- Homepage hero now has a photographic migration fallback.
- Homepage now has a three-image visual storytelling section with descriptive alt text, lazy loading and source links.
- This baseline and acceptance programme is recorded here.
- No Supabase policies, credentials, users, payment settings, SMTP settings or production data have been changed.
- No live POST, staff-account, browser-interaction or mobile screenshot test has yet been executed.
