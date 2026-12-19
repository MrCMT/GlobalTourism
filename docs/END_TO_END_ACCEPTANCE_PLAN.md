# AFRICA SPECTACLE — End-to-End Implementation & Acceptance Plan

## Founding configuration (approved)
- Brand: AFRICA SPECTACLE
- Flagship: THE KENYA EXPERIENCE 2027 — AFRICA SPECTACLE’s inaugural national edition
- Main festival hub: Nairobi flagship venue (specific venue subject to feasibility and approval)
- Migration experience: authorised Maasai Mara-region activities with conservation-led access
- National participation: county and community activations
- Broadcast: global 30-minute flagship programme plus continuous live coverage
- Participation gateway: visitors, partners, sponsors, media and institutions
- Public contact: the organisation profile stores info@africaspectacle.com; end-to-end mailbox delivery verification remains outstanding
- Dates: 23–25 July 2027 are the published edition dates; individual activities, venue, access windows and wildlife encounters remain subject to confirmation
- Friday, Saturday and Sunday are the three programme days
- External email delivery: DISABLED pending explicit user approval
- Real payment collection: DISABLED pending explicit user approval

## Delivery rules
1. Implement in isolated sections on `feat/digital-gateway-proposal-experience`.
2. Preserve the existing Vite + React + TypeScript stack and current Supabase project.
3. Reconcile every database change against live schema, constraints, policies and current migration history.
4. Never disable RLS, expose service-role credentials, or create anonymous read access to applicant data.
5. Do not send external email or collect real money.
6. Do not publish unverified partners, venues, sponsors, artists, operators, migration sightings or event dates.
7. Keep test records visibly marked and excluded from public metrics.
8. Do not merge into `main` or the existing foundation PR without the user's explicit approval.

## Work packages and acceptance criteria

### WP0 — Baseline and change control
- Record current branch, PR, project status, migration history, table inventory, RLS posture, current CI and known advisories.
- Protect the existing draft PR and production branch.
- Acceptance: baseline report committed; all changes isolated on this branch.

### WP1 — Brand, content and public experience
- Review all public routes, navigation, mobile menu, footer, metadata, accessibility and status wording.
- Ensure Nairobi flagship / Mara experience / counties / global digital stage are represented accurately.
- Keep the approved 23–25 July 2027 edition dates visible and the countdown active; never imply unconfirmed programme times, venues or wildlife sightings.
- Acceptance: all routes render; no broken internal links; keyboard navigation and mobile navigation work; no unsupported confirmed claims.

### WP2 — Participation gateway (five pathways)
- Visitor, partner, sponsor, media and institutional expressions of interest.
- Per-pathway field validation, conditional fields, consent, duplicate protection, safe error handling, confirmation reference and clear pending-review status.
- No tickets, payments, bookings or reserve-access permissions are created.
- Acceptance: valid submission succeeds; invalid, missing, malformed and oversized inputs are rejected; duplicate handling is tested; database writes are confirmed; applicant records cannot be read by anonymous users.

### WP3 — Secure administration
- Role-aware queues for the five application categories.
- Review, request changes, approve/reject, internal notes, status history and audit trail.
- Enforce least privilege and organisation-scoped partner access.
- Acceptance: each role can do only its permitted actions; cross-role and cross-organisation access tests fail safely; unauthenticated access is denied.

### WP4 — Supabase integrity and security
- Preserve RLS across exposed tables.
- Review policies, grants, views, functions, storage policies, indexes, auth settings and migration drift.
- No service-role key in browser bundles or Git.
- Acceptance: policy tests, schema checks, advisor checks and secret scans pass; any unresolved critical/high finding is explicitly documented as a release blocker.

### WP5 — Migration intelligence and content governance
- Preserve transboundary Serengeti–Mara framing.
- Separate observation, forecast, source evidence, verification and publication status.
- Protect sensitive wildlife locations.
- Acceptance: only evidence-backed and approved content is public; no fixed crossing guarantee; review workflow and source attribution are present.

### WP6 — Nairobi event, Mara experiences and counties
- Venue feasibility record, capacity assumptions, risk/approval register, event-day programme framework and county participation process.
- No protected-area mass gathering.
- Acceptance: all venues, capacities, dates and access instructions are labelled proposed until documented approvals exist.

### WP7 — Broadcast and media
- 30-minute flagship programme, continuous coverage, media applications, rights register, contributor releases, distribution and contingency plan.
- Acceptance: programme timings total 30 minutes; assets cannot be published without rights status; no broadcaster is represented as confirmed without agreement.

### WP8 — Travel, partners and opportunity marketplace
- Verified provider intake, due diligence, licence/evidence checks, consent, publication approval and correction/removal workflow.
- Acceptance: unverified or draft providers remain unpublished; no fabricated listings, prices or booking availability.

### WP9 — Email and payment safety
- Build notification templates and delivery queue in simulation-only mode.
- Build payment state machine and sandbox test harness only if useful; no live provider credentials or webhooks.
- Acceptance: no external email is sent; no live payment endpoint is called; no transaction is represented as collected or paid.

### WP10 — Analytics and economic impact
- Define source-of-truth metrics for applications, approvals, attendance, visitor origin, enterprise, jobs, media reach and community/environmental outcomes.
- Exclude synthetic records and unverified estimates.
- Acceptance: dashboards show definitions, provenance and date ranges; no fabricated results.

### WP11 — Quality assurance and preview
- TypeScript, lint, production build, unit/component tests, route smoke tests, end-to-end form tests, RLS tests, accessibility, responsive, browser console and dependency scans.
- Iterate on all failures and rerun affected suites.
- Acceptance target: at least 99% of the agreed automated acceptance checks pass, with zero open critical security issues and zero failed critical user journeys. Remaining noncritical items are listed transparently.
- Provide a runnable preview on port 3000 and/or a verified hosted preview URL. A preview link is not a production launch.

## Current implementation status (19 December 2026)

This section supersedes the historical 4 December snapshot below. Work is being carried out on `feat/digital-gateway-proposal-experience`; PR #10 remains unmerged. No production deployment, payment activation, email activation or merge has been authorised.

| Work area | Current status | Verified position / remaining |
|---|---|---|
| Public experience and information architecture | Implemented across the approved 21-page architecture | Pages 1–21 have route/component coverage. Page 1 was signed off; other pages still require current-preview visual acceptance. |
| Kenya 2027 programme | Implemented | Three-day themes are explicitly conceptual; the database currently has 18 draft activities and no published activities. |
| Attendance and ticketing | Implemented with safeguards; intake deliberately gated | Attendance requests are separate from tickets and no prices are calculated. Five registration categories are inactive. A fee-neutral database migration and staff-only review queue are in place. The public intake flag remains false until the revised Edge Function is deployed and end-to-end tested. |
| Travel and accommodation | Implemented with publication controls | Public pages show approved listings only. Current accommodation listings remain pending; no unapproved providers are advertised. |
| Media and broadcast | Implemented with publication controls | Media library shows only published, rights-cleared assets. No public media assets are currently published; broadcast remains a production concept, not a live stream. |
| Host nations and participation | Implemented | Public host register filters to public host-cycle records; bids are restricted to authorised national representatives; public voting is advisory and campaign-dependent. |
| Partners and investment | Implemented with publication controls | No active sponsor opportunities are currently published. The public page makes no unsupported partnership or investment-return claims. |
| Supabase baseline | Security review completed | No public-schema tables were found with RLS disabled; public views use security-invoker; sensitive intake is restricted by staff RLS and column grants. Auth leaked-password protection remains disabled. |
| Dependencies and CI | Remediation in progress | Vite and semver advisories were patched; the last recorded audit showed zero vulnerabilities. Latest lint/build workflow must pass on the current branch head before this can be accepted. |
| Live form and staff workflows | Not fully verified | No controlled end-to-end public form submissions or full staff-role matrix tests have been recorded in this run. |
| Legal, venue and event operations | Owner/institutional action required | Legal registration, venue feasibility, government approvals, permits, safety, capacity and operational plans remain outstanding. |
| Email and payments | Deliberately disabled | Requires owner-approved providers, credentials, policy decisions and sandbox tests. No live email or payment is active. |
| Browser and device QA | Outstanding | AI Studio preview reports that GitHub changes are available to pull. Current-commit desktop/tablet/mobile, accessibility, browser-console and route journey acceptance is not recorded. |

### Verified current database posture

- 54 active African country identities are present; this does not mean 54 fully populated and verified national profiles are ready.
- The Kenya 2027 edition record now uses the canonical name “The Kenya Experience — Inaugural Edition”.
- 18 programme activities are draft; none are published.
- Five registration categories are inactive.
- No sponsor opportunities are active.
- Accommodation listings are pending approval; no provider is shown publicly unless approved.
- No media assets are currently published with cleared rights.
- Public host-cycle records include the Kenya inaugural edition and proposed future cycles; proposed hosts are not represented as confirmed hosts.
- Supabase reports one Auth warning: leaked-password protection is disabled. This requires account-owner configuration and a fresh security scan.

### Current release blockers

1. Pull the latest GitHub branch into the AI Studio workspace, then complete visual and route testing on that exact build. Automated code-quality checks have passed on the verified code commit.
2. Obtain a green current-head quality workflow covering route contracts, dependency audit, typecheck, lint and production build.
3. Deploy the revised fee-neutral attendance Edge Function only after approval, then complete controlled form submissions and verify the staff review queue, references and anonymous-read restrictions. The public form remains disabled until then.
4. Provision real least-privilege staff accounts and complete the access matrix.
5. Confirm the legal entity, governance, privacy/retention and cross-border data-processing arrangements.
6. Confirm the Nairobi venue, Mara access model, county participation, permits, capacity, security, safety and emergency arrangements.
7. Complete the media rights register and upload approved campaign/broadcast assets.
8. Configure and verify the public mailbox and social profile links.
9. Obtain explicit owner approval before activating email delivery, payments, merging or production deployment.

## Historical implementation snapshot (4 December 2026)

| Work package | Status | Evidence / remaining |
|---|---|---|
| WP0 — Baseline and change control | In progress | Separate feature branch and draft PR #2; production branch and original PR untouched |
| WP1 — Brand, content and public experience | Partial | Foundation pages exist; homepage and three-day programme aligned to approved decisions; full route, accessibility and device QA pending |
| WP2 — Participation gateway | Implemented, not fully verified | Five-pathway form, Edge Function, private intake table, consent, server validation, honeypot and connection rate limiting; live HTTP/browser submission tests pending |
| WP3 — Secure administration | Partial | Protected intake review queue and category-scoped RLS; full admin modules and account-by-account tests pending |
| WP4 — Supabase integrity and security | Partial | New intake tables use RLS, least-privilege grants and category-scoped policies; existing Auth leaked-password warning remains |
| WP5 — Migration intelligence | Existing foundation | Existing migration pages and functions retained; source quality, observations and protected-location tests pending |
| WP6 — Nairobi, Mara and counties | Planning/content only | Approved model represented in programme content; venue feasibility, authority approvals, capacity and operational plan pending |
| WP7 — Broadcast and media | Planning/content only | 30-minute + continuous coverage concept represented; rights, production and distribution agreements pending |
| WP8 — Travel, partners and marketplace | Existing foundation | Existing verified-listing safeguards retained; application workflows, verification and booking flows pending |
| WP9 — Email and payment safety | Disabled by design | No SMTP activation or payment provider; simulation and release controls still need comprehensive tests |
| WP10 — Analytics and impact | Pending | Definitions, provenance, dashboards and baseline measures not yet delivered |
| WP11 — Quality assurance and preview | Partial | CI typecheck/lint/build passed on earlier iteration; repeat after latest content/doc changes; live browser, E2E, accessibility and hosted preview pending |

This status is intentionally conservative. The programme is not 99% complete and must not be represented as production-ready.

## Required test matrix
- Routes: home, migration, experience, discover, culture, business, attend, travel, media, partners, authentication, observations, not-found and legacy redirect.
- Forms: each of the five pathways; required fields; email/phone format; lengths; select values; consent; honeypot/rate controls where available; duplicate; network failure; server validation; success reference.
- Roles: anonymous, visitor, super admin, platform steward, edition manager, registration manager, finance manager, partner manager, media manager, check-in operator and scoped partner.
- Security: RLS read/write boundaries, privilege escalation, IDOR, XSS-safe rendering, SQL injection resistance through parameterised client use, secret scanning, storage access.
- Business rules: no unapproved dates, no reserve-entry implication, no payment collection, no external email delivery, no unverified listings, no guaranteed migration sighting.
- Accessibility: keyboard-only, labels, error announcements, focus management, contrast and reduced motion.
- Responsive: narrow mobile, tablet and desktop viewports.
- Resilience: empty data, API failure, slow network, invalid response and refresh/deep-link behaviour.

## Release gates
- Gate A: public-interest launch (campaign + five working forms + privacy/security baseline).
- Gate B: partner/institutional mobilisation (verified intake and admin workflow).
- Gate C: event confirmation (dates, venue, capacities, approvals and safety).
- Gate D: commercial release (terms, pricing, provider integrations and explicit user approval for payments).
- Gate E: external email activation (mailbox verified and explicit user approval).
- Gate F: event go/no-go (all operational and broadcast readiness checks).

## Reporting
For each work package record: status, changed files, migration impact, tests executed, pass/fail counts, known risks, preview URL/port and next acceptance gate. Never claim completion without test evidence.
