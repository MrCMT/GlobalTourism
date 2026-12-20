# QA Report — Iteration 4

**Assessment date:** 19 December 2026  
**Repository:** `MrCMT/GlobalTourism`  
**Branch:** `feat/digital-gateway-proposal-experience`  
**Verified commit:** `30188c93c9ca8f12d87b987dd9fd86f2964ee49b`  
**GitHub Actions run:** #1255 — success

## 1. Automated quality gate

| Check | Result |
|---|---|
| Dependency installation (`npm ci`) | Passed |
| Route-contract regression tests | Passed |
| Dependency vulnerability report | Passed — 0 reported vulnerabilities |
| TypeScript typecheck | Passed |
| ESLint | Passed |
| Production build | Passed |

The dependency remediation updated Vite from 7.3.7 to 7.3.8 and transitive semver from 6.3.1 to 6.3.2. The lockfile audit at the verified commit reported zero low, moderate, high or critical vulnerabilities.

## 2. Implementation coverage

The approved 21-page architecture has route/component coverage. A page-by-page implementation register is maintained in `AFRICA_SPECTACLE_DIGITAL_ARCHITECTURE_NAVIGATION_BLUEPRINT.md`.

Notable safeguards and corrections in this iteration:

- Primary navigation now leads with **Discover Africa**, followed by the Kenya inaugural edition, Global Calendar, MOTHERLAND and Take part.
- The Kenya 2027 media/live page is distinct from the continental Media Centre.
- The Kenya edition homepage and programme page query only published activities belonging to the 2027 national edition.
- Ticket categories are scoped to the Kenya 2027 edition and appear only when active.
- The public ticket page does not advertise inactive or unapproved prices.
- Attendance intake no longer calculates provisional prices in source code. The database permits null price snapshots, defaults requests to `received`, and uses the canonical event code.
- A staff-only attendance request queue was added. Supabase RLS and column grants limit review/update to authorised staff; anonymous reads and writes remain denied.
- The public attendance submission path is deliberately disabled in source until the revised Edge Function is deployed and tested.
- The Kenya migration photograph now carries a visible CC BY-SA 4.0 attribution.
- Unused map/video environment requirements were removed; the migration map uses its built-in OpenFreeMap style fallback.
- The homepage no longer places an inactive ticket panel immediately below the continental hero.
- A Truehost/Apache SPA rewrite file and optional static-hosting runbook were prepared. Nothing was uploaded or deployed.

## 3. Supabase verification

The database migration `20261219190000_make_attendance_intake_fee_neutral.sql` was applied successfully.

Verified controls:

- No public-schema tables were found with RLS disabled.
- Public views use `security_invoker=true`.
- Sensitive event attendance requests have staff-only SELECT and status-update policies.
- Authenticated staff receive column-level read access; only the status column is updateable.
- Anonymous users have no access to event attendance requests.
- The public media bucket remains separate from the private press-assets bucket.
- Supabase health scan returned no health findings.
- The current security scan reports one outstanding Auth warning: leaked-password protection is disabled.
- The performance scan reports 213 unused indexes. These were not removed without workload evidence.

Current content state:

| Data area | Verified state |
|---|---|
| African country identities | 54 records |
| Kenya 2027 programme activities | 18 draft; 0 published |
| Kenya 2027 registration categories | 5 inactive |
| Attendance requests | 0 existing rows at migration time |
| Accommodation listings | Pending approval |
| Media assets | 0 published with cleared rights |
| Sponsor opportunities | 0 active |
| Host cycles | Kenya inaugural; future proposed cycles remain proposals |

## 4. Not yet verified

- Current AI Studio visual acceptance. The connected AI Studio tab reported that GitHub changes were available to pull; its old preview is not evidence of the verified commit.
- Desktop, tablet and mobile screenshots for the current branch.
- Browser-console/network review, accessibility, keyboard and screen-reader testing.
- Live end-to-end submission through the revised Edge Function. The source has been updated but the function has not been deployed.
- Staff queue sign-in and status-update test using a real authorised account.
- Public mailbox delivery, domain SSL, DNS target and social-profile live status.
- Production media rights clearance for the homepage carousel and public-bucket MOTHERLAND images.

## 5. Release decision

**Code quality:** passed on the verified commit.  
**Production readiness:** not approved.

Do not merge, deploy, activate email, activate payments or enable attendance submissions without explicit owner approval.

Outstanding owner/institutional items include legal registration and governance, confirmed Nairobi venue, Mara access and conservation arrangements, county and government agreements, permits, safety and emergency planning, broadcast partners and rights, final media assets, public domain hosting configuration and mailbox verification.

The latest public domain lookup reports an OLITT/Truehost coming-soon landing page at `africaspectacle.com`, not this application. The approved hosting destination must be selected and connected before launch. Preserve existing MX/SPF records while Truehost email remains in use.
