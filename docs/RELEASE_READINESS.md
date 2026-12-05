# AFRICA SPECTACLE — Release Readiness Report

**Assessment date:** 5 December 2026  
**Repository:** `MrCMT/GlobalTourism`  
**Branch:** `feat/release-readiness-visuals`  
**Supabase project:** `sxjtwgwcxusxebweapod`

## Executive decision

The platform has received a release-readiness improvement tranche, but it is **not yet certified for public production launch**. The website's visual story, map provider default, dependency audit and selected database performance findings have been improved. Several launch-critical items still require account-owner configuration, live browser/device testing or external credentials.

Do not interpret a successful code build as proof of operational readiness.

## Completed in this tranche

- Added an immersive three-story homepage image section and replaced the abstract migration hero artwork with interim migration photography.
- Added image descriptions, lazy loading for below-the-fold images, image credits and an explicit notice that the photography is illustrative and will be replaced by commissioned, rights-cleared campaign assets.
- Images are sourced from Unsplash pages marked free to use under the Unsplash License:
  - Wildebeest: https://unsplash.com/photos/wildebeest-grazing-in-a-grassy-savanna-landscape-ZaMYDt6FE58
  - Elephant: https://unsplash.com/photos/an-elephant-stands-proudly-in-the-african-savanna-ltoD8LNvlxs
  - Mara sunrise: https://unsplash.com/photos/acacia-tree-silhouetted-against-an-african-sunset-Q4QXdCCbVzI
- Switched the migration map's no-key default from the shared OpenStreetMap raster tile endpoint to the OpenFreeMap Liberty vector style: https://tiles.openfreemap.org/styles/liberty. The style endpoint was reachable during this review. MapLibre's visible attribution control remains enabled. OpenFreeMap is free and permits commercial use, but does not provide an SLA; monitor usage and arrange a supported provider if traffic or availability requirements outgrow the public service.
- Corrected the unused `Leaf` import that caused the first `main` quality workflow to fail lint.
- Ran the dependency remediation workflow. The workflow completed successfully: dependency audit, TypeScript typecheck, ESLint, production build and `npm audit --audit-level=low` all passed for the workflow's checked branch snapshot. A separate quality run is validating the latest visual/map changes; record its final result before merging.
- Added indexes for all 12 foreign-key columns identified by Supabase's database linter. A fresh issue scan no longer reports unindexed foreign keys.
- Confirmed Row Level Security remains enabled on `public.public_intake_rate_limits` and `private.payment_webhook_events`. Both have explicit deny-client policies; do not remove them or disable RLS.

## Application and staff-access status

The public intake Edge Function is active and supports five application types:

1. Visitor
2. Partner
3. Sponsor
4. Media
5. Institution

The function validates the submitted fields, requires privacy consent, uses a honeypot and hashed-IP rate limiting, writes submissions as `pending_review`, and deliberately does not send email, take payment or create a booking.

**Live end-to-end submissions have not yet been verified in this tranche.** The GitHub and Supabase connectors available for this run did not provide a direct authenticated browser/HTTP interaction for posting the five forms and checking the resulting UI. Do not claim that all five pathways passed until each is submitted through the real public form and its reference/status is checked.

The database currently contains only one assigned staff role: `super_admin`. The role-specific review policies are present, but the following staff workflows cannot be fully validated until the respective real Auth accounts are created and assigned roles: registration manager, partner manager, finance manager and media manager. Do not create fabricated Auth users or grant everyone super-admin access.

The review queue is protected by Supabase authentication and row-level policies. Test both positive and negative cases: each role must see only its permitted application types and must be unable to read or update other categories.

## Outstanding release gates

### 1. Authentication security — owner action required

Supabase reports **Leaked Password Protection Disabled**. Supabase's current documentation says this feature is available on the Pro plan and above; this project is on the Free plan, so the warning cannot be cleared without upgrading. Keep strong password-length/complexity requirements and MFA where available, and rerun the security issue scan if the project plan changes.

Reference: https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection

### 2. Live application tests

Run the five real pathways with controlled test identities and unique test markers. Verify successful reference generation, database persistence, privacy consent, required-field validation, honeypot behaviour, rate-limit behaviour and no unintended public read access. Remove test records only after preserving the test evidence and confirming the exact test references.

### 3. Staff permissions

Create/invite real staff Auth users through the Supabase Auth administration workflow, then assign least-privilege roles. Test unauthorised, wrong-role, correct-role and super-admin access, including status updates and row-level enforcement. Never expose service-role credentials in the browser.

### 4. Browser, mobile and accessibility QA

Still required: real desktop and mobile browser checks, small-screen navigation, form usability, keyboard-only navigation, focus visibility, screen-reader labels, reduced-motion behaviour, colour contrast, image alternative text, map controls, loading/error/empty states, and performance on a slower connection. No visual browser/device acceptance test is recorded here.

### 5. Migration film and media rights

The `media_items` row for the welcome film remains unpublished. The referenced object was not found in `gkme-public-media`; therefore the video is not ready to serve. The supplied source clip also had a visible DreaminaAI watermark and needs a clean master plus rights confirmation. Keep the row unpublished until the binary is uploaded, playback is verified and usage rights are documented.

The interim Unsplash photos are not official event coverage. Replace them with commissioned/owned campaign assets when available and retain creator credits/licence evidence.

### 6. Map operations

The map now has a no-key OpenFreeMap default and optional `VITE_MAP_STYLE_URL` override. Verify real rendering in supported browsers, map attribution, geospatial overlay accuracy, keyboard controls and tile loading under normal traffic. OpenFreeMap is a best-effort public service without an SLA; a formal high-availability map service may be needed for a high-profile international launch.

### 7. Email and payments

Email delivery and payment processing remain **unconfigured**. They require owner-approved providers, verified sending domains, API credentials/secrets, webhook endpoints, refund/settlement rules, and end-to-end sandbox testing. No real email or payment should be sent or collected until those steps are complete. The current application flow accurately states that no email is sent and no payment is collected.

## Release gates before public launch

- [ ] Latest quality workflow passes on the release-readiness branch.
- [ ] Merge reviewed changes into `main` only after the latest CI result is green.
- [ ] Enable leaked-password protection and rerun Supabase security checks.
- [ ] Complete five live public-form submissions and preserve evidence.
- [ ] Provision real least-privilege staff accounts and complete access-matrix tests.
- [ ] Complete desktop/mobile/accessibility/browser security review.
- [ ] Upload and verify licensed welcome/migration media before publishing metadata.
- [ ] Verify production map rendering and decide whether the no-SLA public tile service is adequate.
- [ ] Configure and test approved email and payment providers before activating those features.
- [ ] Confirm production environment variables, domain/HTTPS, backups, monitoring, error reporting and rollback plan.
- [ ] Obtain explicit owner approval before production deployment.

## Operational safety

RLS remains enabled. No service-role key has been added to frontend code. No real email, payment, booking, protected-area admission or production deployment has been activated by this tranche. Registration remains distinct from permission to enter a protected area.
