# AFRICA SPECTACLE — Existing Platform Audit and Comparison Matrix

**Audit date:** 11 December 2026  
**Repository:** MrCMT/GlobalTourism  
**Branch reviewed:** feat/kenya-spectacle-bookings-payments  
**Reviewed branch head:** 83fc08c2141b983b35045ed655b97ec492c93b2e  
**Pull request:** #9 — open, unmerged  
**Supabase project:** sxjtwgwcxusxebweapod  
**Audit type:** Source-code, route, database, migration, Edge Function, CI and governance-document inspection.

## 1. Executive assessment

The existing application is a substantial technical foundation, not a blank tourism website. It already contains a React/TypeScript public site, an extensive Supabase data model, migration-intelligence capabilities, destination voting and host-bid workflows, visitor/partner/sponsor/media/institution intake, event booking-request intake, and multiple operational domains.

However, the present implementation is **not yet the full AFRICA SPECTACLE platform described by the founder**.

The gap is not primarily the number of pages or database tables. The gap is the distance between:
- a compelling public story and a comprehensive, evidence-backed national showcase;
- a directory of seeded records and a verified, actively participating ecosystem;
- a database schema and operational workflows that have been tested end-to-end;
- a Kenya founding edition and a reusable pan-African country/edition platform;
- a public website and a permanent publishing, partnership, opportunity and intelligence operation.

**Strategic conclusion:** preserve the existing stack and most of the existing database. Do not restart or migrate frameworks merely for fashion. Reorganise the product around the permanent African platform, build the missing national showcase and participant workflows, and activate data only when it has evidence, an owner and an approved publication state.

## 2. What AFRICA SPECTACLE is required to deliver

AFRICA SPECTACLE is an independent African-founded convener, showcase producer, storyteller, connector and digital platform. It brings together the natural phenomena, people, cultures, destinations, capabilities, achievements and opportunities of a host country, then connects that national story to Africans and global audiences.

The event is the public spectacle; the national showcase is its substance; the permanent digital platform is its infrastructure; participating organisations retain their mandates and commercial roles; the business model creates opportunities for AFRICA SPECTACLE and its participants.

Kenya 2027 is the founding demonstration, with the Great Wildebeest Migration as the defining natural story. The migration must remain a central anchor, but it must not reduce the platform to safari booking or wildlife tourism.

## 3. Evidence and scope

This review inspected the branch tree and key route/page files, the current PR metadata, the Supabase table inventory and selected schemas, migration history, selected row counts/status distributions, RLS policy metadata, Supabase issue scan, active Edge Function inventory and source, and existing QA/release documents.

The review is not a completed visual browser audit. No current deployed preview for this exact branch head was available in the connected browser tabs. No real public form submissions, payments, ticket issuance, external email delivery, partner onboarding, or live mobile/device tests were performed. Findings below distinguish source/database evidence from untested assumptions.

## 4. Comparison matrix

| What we envisioned | What exists | What works / evidence | What is missing | What must change | Exact implementation |
|---|---|---|---|---|---|
| A permanent pan-African platform, not a one-off Kenya event | AFRICA SPECTACLE page, founding story, Africa-oriented homepage copy, host-cycle and country-story tables | Permanent brand concept and five spectacle pillars are represented; host-cycle data is database-backed | Country master catalogue and full country profile system; country-level content operations; clear separation of permanent brand, host edition and event | Make the permanent platform the parent identity; editions are instances of it | Add canonical country, region, edition and host relationships; country profile CMS; edition template; explicit host status and evidence; remove Kenya-only assumptions from reusable components |
| A world-class public opening that explains the proposition immediately | Homepage hero and visual story sections; separate AFRICA SPECTACLE page; founding manifesto | Strong editorial direction, strong visual ambition, migration is prominent and the master brand is present | One unmistakable first-screen explanation of what the platform is, what the current edition is, and what visitors can do; consistent path from story to participation/discovery | Rework information hierarchy, not just imagery; reduce competing entry points | Design one master homepage journey: AFRICA SPECTACLE promise → current Kenya 2027 story → discover the national showcase → participate → partner/invest → explore future editions |
| A national showcase of the host country | Kenya discovery, culture/food and business pages; county table; destination catalogue; organisation and tourism tables | Some national themes exist: people, heritage, agriculture, industry, trade, investment, conservation and culture | Deep, structured and sourced national content across all 47 counties, sectors, institutions, products, production, exports, research, innovation, achievements and opportunities | Expand from themed landing-page copy to a browsable evidence-backed national knowledge system | Create country showcase domains and records for sectors, institutions, capabilities, products, projects, achievements, county stories and evidence; searchable public views; steward review and publication workflow |
| Africans discovering their own countries | Kenya discovery and destination content; 47 counties; 47 county participation rows | County reference data exists | Current county participation rows are all draft and have zero organisations, participants and activities; destination records are not public | Do not imply county activation from placeholder rows; create real county submission and curation journeys | County profile pages; county focal-point onboarding; open contribution intake; evidence requirements; editorial approval; county dashboard and participation status |
| Africa-wide destination discovery | Five Africa regions and a 30-record destination catalogue | Regional taxonomy exists; destination catalogue schema supports type, county, circuit, source and verification fields | Catalogue is currently Kenya-focused; all 30 destination rows are draft, unverified and not public; no full country catalogue | Build the continental structure gradually with balanced evidence and country-level ownership | Add African country master records and region relationships; country/destination/attraction hierarchy; sourced destination imports; duplicate resolution; evidence status; multilingual fields; search and map |
| Great Migration as the founding global phenomenon | Migration map, cycle phases, species, habitats, threats, estimates, evidence, bulletins, learning, guides, observation and public feed components | Strong specialist information architecture; public feed separates sourced evidence and reviewed observations; map disclaimer says it is not live tracking and sightings are not guaranteed | No verified public observation rows; only a small set of source-supported records; no proof of continuous live tracking; map seasonal zones are indicative | Keep migration as the anchor, but be precise about historical/indicative/live data | Expand evidence sources and review cadence; timestamp every update; distinguish observed, forecast, historical and indicative layers; source attribution; sensitive-location controls; conservation review |
| Global storytelling and editorial media operation | Visual Stories, Motherland, Global Spotlight page structure, media items and editorial standards | Story-led pages and Global Spotlight editorial standards/treatment exist | Only 2 media_items, 0 media_assets, 0 country story episodes; homepage and story collections include hardcoded content; no complete editorial workflow/rights register demonstrated | Turn storytelling from static pages into a managed publishing operation | CMS for stories, episodes, contributors, sources, rights, captions, translations, review and publication; media storage and rights clearance; scheduled publishing; editorial analytics |
| A recurring Global Spotlight | 15-minute Global Spotlight concept, scripts/treatment, country collections | Editorial concept and standards are documented; country collections are seeded for Kenya, South Africa and Ghana | No published episodes; country story collections are planned and unpublished | Keep future editions proposed until formally confirmed; publish only produced/cleared media | Episode production pipeline; status from pitch → research → production → legal/rights review → approved → scheduled → published; link each episode to country, edition and evidence |
| Business, industry and enterprise showcase | 91 organisations, 77 tourism businesses, product catalogue, sponsor opportunities | Organisation/business schemas and profile fields exist | 90 organisations are unverified and not public; 77 tourism businesses are draft; no comprehensive non-tourism industry/capability directory; no product variants or live commercial catalogue | Extend beyond tourism operators to the national productive economy; make verification real | Organisation claim/profile workflow; legal identity and evidence; industry/sector taxonomy; capability, product, production, export and supplier profiles; owner approval; correction/expiry process |
| Investment opportunity gateway | Generic business page, products, sponsor opportunities and organisation records | Some business/enterprise framing and sponsorship schema exists | No dedicated investment-project/opportunity domain, due diligence records, investor enquiries or introduction workflow | Build a carefully governed opportunity gateway, not a promise of investment facilitation authority | Investment project schema: promoter, sector, location, stage, capital range, documents, permits, risks, evidence, public status; investor interest/enquiry; controlled introductions; disclaimer and audit |
| Open ecosystem for existing organisations | Organisations, tourism businesses, institutional partnership, memberships, partner activity, supplier and exhibitor tables | The core relational structures exist | 0 organisation memberships, 0 institutional partnerships, 0 partner activities, 0 cultural exhibitors, 0 exhibitor participation and 0 supplier applications | Make the ecosystem operational while preserving partner autonomy | Public organisation registration/claim; role-based organisation workspace; verification; partner agreement; programme/exhibition applications; tasks/deliverables; participation status; audit trail |
| Global audience participation | Public destination vote, sharing/QR, host bidding and participation intake | Vote system and host bid workflows exist; vote tallies are protected; host bids are restricted by authorisation | Vote campaign is draft, 0 votes; 0 host bids and 0 host-bid authorisations; no public campaign launch readiness proof | Keep vote closed until shortlist, evidence, bot protection and governance are approved | Add CAPTCHA/abuse protection, campaign edition selector, tested OTP/email, launch checklist, public results rules, authorised host-bid onboarding and auditable decisions |
| Event participation and registration | Visitor/partner/sponsor/media/institution intake; registrations and participants tables; booking-request page | Public intake Edge Function validates submissions, requires consent, rate limits, and returns a reference; it intentionally does not send email or take payment | Only 1 public intake application in DB; live five-pathway end-to-end acceptance not evidenced; no staff role matrix tested | Treat expressions of interest as applications, not confirmed participation | Test all five pathways; build staff queues, status history, notes, role restrictions, applicant confirmation and communication workflow; label pending review clearly |
| Event ticketing, payments and attendance | Booking request Edge Function and booking-request table; registration/payment/pass/attendance schemas | Booking request is explicitly not a ticket; Edge Function states no payment is collected; capacity/finance structures exist | 0 event booking requests, 0 passes, 0 check-ins, 0 refunds/reconciliations; payment provider not configured/approved | Do not imply checkout or confirmed ticket availability | Finalise event terms/pricing/capacity; provider sandbox; order/payment state machine; signed webhooks; refunds/reconciliation; pass issuance; offline check-in; test all lifecycle transitions before live payments |
| Travel and tourism marketplace | Tourism businesses, operators, accommodation, transport, experiences, packages and bookings tables; links to external providers | 77 tourism businesses, 30 tour operators, 47 accommodation listings, 5 transport routes and 13 stops are present | 77 tourism licence checks are all not_checked; all 77 tourism business listings are draft; all 47 accommodation listings are pending; 0 tour packages, departures, tour bookings, transport schedules or transport bookings | Do not show seeded records as verified or bookable; position external operators as independent providers | Verification queue; TRA/licence evidence validation and expiry; business consent; publishable profile; service/pricing/availability intake; operator dashboard; external booking handoff or later native booking integration |
| Culture, creativity and exhibitions | Culture/food page and cultural exhibitor, performer, programme activity and booking tables | Cultural categories and programme activity structures exist; 18 programme activities are seeded | 0 cultural exhibitors and performer bookings; no evidence of confirmed artists or community consent | Present cultural content as curated national story, not assumed event line-up | Community/creator applications; rights and consent; curator workflow; exhibition application and allocation; programme scheduling; contracts and safeguarding |
| Media and press relations | Media organisations, accreditation, assets, press releases and announcements tables | 10 media organisation records; 1 press release and 1 announcement | 0 media accreditation applications and 0 media assets; no complete press room or rights-cleared downloadable media library | Create a functional press/media centre | Media registration and credential workflow; newsroom; media kit; approved logos/photos/video; rights and embargo metadata; press release CMS; media contact directory |
| National and event impact reporting | 47 county participation rows, economic impact, employment, campaign attribution and data quality tables | Data quality checks/results and data-gap register exist; data governance intent is strong | 0 economic impact records and no actual participation counts; current county values are zero/draft | Avoid fabricated reach, jobs, investment or visitor metrics | Define metric dictionary and source-of-truth; event check-in and survey integrations; enterprise participation; visitor origin; jobs/transactions evidence; verification and methodology notes; dashboards only from actual data |
| Partner and sponsor commercial model | Sponsor opportunities, sponsorships, deliverables, institutional partnerships | Basic schema and partner page exist | 0 sponsorships, 0 deliverables, 0 institutional partnerships; no commercial package acceptance evidence | Separate open public-interest participation from paid commercial inventory | Sponsor prospectus CMS; inventory/benefits/availability; proposal and contract; invoice/payment status; fulfilment evidence; partner portal and impact report |
| Multi-edition governance | Host-cycle table and host bid workflow; 3 host cycles seeded | Kenya 2027 marked inaugural; South Africa and Ghana marked proposed; host bid acceptance has governance controls | Proposed cycles have is_public=true while not formally confirmed; no host bids/authorisations; no country-specific operational readiness evidence | Proposed must be visible only with unmistakable proposed status; no implied commitment | Enforce status/visibility gates and confirmation evidence; host selection criteria; country readiness assessment; signed agreement; edition-specific programme, budgets, risk and delivery owner |
| Consistent event dates and programme truth | Host-cycle DB and calendar use 23–25 July 2027; booking page requests Saturday 24 July 2027 | The three-day schedule is represented consistently across the live calendar and booking request page | An existing acceptance-plan document still says dates are unconfirmed and says no countdown/date until approved; this is stale against the approved 23–25 July 2027 founding configuration | Establish one authoritative edition record and reconcile all documents/UI from it | Treat host-cycle/edition record as source of truth; update outdated acceptance/release documents; make single-day booking explicitly a Saturday attendance request within the three-day edition; derive calendar and date labels from DB rather than repeated literals |
| Security, privacy and administration | RLS enabled on all inspected public/private tables; role helper, admin pages, five active Edge Functions, privacy/terms routes | No RLS-disabled tables were found; vote tally protections and least-privilege patterns are implemented | event_booking_requests has RLS enabled but no policies; leaked-password protection warning remains; role-specific staff accounts/workflows are not fully proven; public Edge Functions use wildcard CORS | Keep RLS on; close the booking table access gap by explicit service-only grants/policies and tests; complete role and auth settings | Audit grants and policies for every exposed table; verify function service-role usage; add explicit deny/service-only intent for booking requests; configure password protection when plan permits; CORS origin policy where appropriate; test anonymous/wrong-role/owner/admin paths |
| Content governance and source quality | Data gap register, source/evidence fields, destination verification fields, migration evidence, editorial standards | Governance is considered in schema and docs | Large volume of unverified/draft records; source URLs may be broad landing pages rather than specific supporting evidence; no complete source-check/expiry process across every domain | Evidence must be attached to individual claims and records, not merely a generic source homepage | Evidence register with publisher, exact source URL, publication date, checked date, claim supported, rights, reviewer, confidence and expiry; automated stale-source reminders |
| Accessibility, performance and responsive quality | Shared React layout, Tailwind, navigation and image descriptions; quality workflow | Typecheck, ESLint and production build pass at reviewed head | No current-commit visual browser QA, mobile-device QA, keyboard/screen-reader audit, automated browser tests or performance report | Treat these as release gates, not polish | Playwright or equivalent E2E suite; desktop/mobile route smoke tests; axe accessibility; Lighthouse/Web Vitals; keyboard/focus checks; image and map performance tests |
| Maintainable technology foundation | Vite + React 18 + TypeScript + React Router + Tailwind + TanStack Query + Supabase + MapLibre | Existing stack is coherent and quality workflow passes | No test script or test suite shown in package scripts; content architecture is partly hardcoded; large monolithic ExperiencePages component | Keep stack; improve modularity and add tests/CMS data boundaries | Extract route modules and reusable design components; shared types; query/service layer; CMS-driven content; tests; typed database contracts; avoid framework migration without measured benefit |

## 5. Existing route inventory

The route configuration includes these main public experiences:
- / — Home
- /africa-spectacle — permanent platform vision, editions and host cycles
- /founding-story — founding manifesto
- /calendar — event calendar
- /migration — Great Migration map and annual cycle
- /intelligence and subroutes — species, cycle, habitats/threats, evidence and bulletins
- /observations, /participate/observe, /participate/my-observations — observation journeys
- /experience — Kenya experience
- /discover — Discover Kenya
- /culture — Culture and Food
- /business — Business Opportunities
- /attend and /book — attendance and booking request
- /participate — visitor/partner/sponsor/media/institution intake
- /travel, /media, /partners — travel, media and partner pages
- /visual-stories, /motherland — editorial features
- /vote/next-africa-destination — destination vote
- /host/bid — invitation/authorisation-based host bid
- /contact, /privacy, /terms, /responsible-tourism
- Protected admin routes for AFRICA SPECTACLE, destination vote, host bids and intake.

The main structural issue is not absence of routes. It is that many routes describe Kenya's inaugural event or supporting tourism functions, while the complete national showcase, continental discovery and organisation participation model is not yet realised as a consistent set of working products.

## 6. Database and operational evidence

### Current inventory
The inspected database inventory contains 151 tables across the public/private schemas, with RLS enabled on all inspected tables and no RLS-disabled table found.

Selected live row counts/statuses:
- 47 counties.
- 91 organisations: 90 unverified and not public; 1 unverified and public.
- 77 tourism businesses: all draft.
- 77 tourism licence verification records: all not_checked.
- 47 accommodation listings: all pending.
- 30 destination catalogue records: all draft, unverified and not public.
- 30 tour operators.
- 47 county participation records: all draft, all zero organisations/participants/activities.
- 3 host cycles: Kenya inaugural 2027; South Africa and Ghana proposed 2028.
- 3 country story collections: all planned and unpublished.
- 0 country story episodes.
- 2 media items; 0 media assets.
- 1 press release; 1 announcement.
- 0 institutional partnerships; 0 organisation memberships.
- 0 economic impact records.
- 1 public-interest intake application.
- 0 destination votes; 0 host bids; 0 host-bid authorisations.
- 0 event booking requests; 0 passes; 0 check-ins.
- 0 tour packages, tour departures, tour bookings, transport schedules or transport bookings.

These counts describe database state, not evidence of real-world participation, verified businesses or production readiness. The seeded and draft records must remain unpublished until checked.

### Data-model gaps
- No full African country master catalogue was identified in the inspected table inventory; the five-region table is present, but the destination catalogue is currently a Kenya destination list.
- No dedicated investment project/opportunity table was identified; current products and sponsor opportunities are not substitutes for a due-diligenced investment gateway.
- Country story episodes and media assets are empty, so the editorial concept has not yet become an operational media library.
- The data-gap register is a useful control and should become an actively maintained programme dashboard, not a static list.

### RLS and security notes
- All inspected tables have RLS enabled.
- Supabase reports public.event_booking_requests has RLS enabled but no policies. This may be intentional if writes are exclusively through a trusted Edge Function, but it must be explicitly validated against grants and function credentials; do not solve it by disabling RLS.
- Supabase security scan reports leaked-password protection disabled. Treat as a warning to resolve when supported by the current Auth plan/settings.
- A number of internal tables have no SELECT policies. That can be intentional least-privilege design; do not add public read policies merely to clear a linter.
- The vote system has a private tally store and a protected public counts view; keep this design and test its authorization boundaries.
- Public intake and booking functions are unauthenticated public endpoints by design and must retain strict server-side validation, rate limiting, honeypot/abuse controls and least-privilege database access.
- Do not expose service-role keys in the frontend or loosen RLS for convenience.

## 7. Code and delivery quality

### Confirmed
- Reviewed branch head: 83fc08c2141b983b35045ed655b97ec492c93b2e.
- PR #9 is open and unmerged.
- GitHub Actions quality workflow for the reviewed head completed successfully (run 48779091344).
- The workflow runs dependency installation, TypeScript typecheck, ESLint and production build.
- The dependency audit step is report-only/non-blocking in the current workflow.
- package.json exposes typecheck, lint and build, but no automated test or browser-test script was identified.

### Not confirmed
- Current deployed preview matches the reviewed branch head.
- Desktop/mobile visual acceptance.
- Accessibility conformance.
- End-to-end form submission and staff review.
- Payment sandbox or live payment.
- Email delivery.
- Real ticket/pass issuance and check-in.
- Current live booking inventory or provider verification.

Existing QA documentation also records partial-pass status and outstanding browser, live-form and staff-role tests. This audit preserves that distinction.

## 8. Priority implementation plan

### P0 — Trust and launch integrity
1. Resolve the event_booking_requests RLS/grant design and prove the booking Edge Function is the only intended public write path.
2. Keep destination voting closed until CAPTCHA/abuse protection, verified campaign evidence, OTP delivery and campaign governance are tested.
3. Keep unverified operators, destinations, hosts, sponsors, venues and media unpublished.
4. Reconcile dates and statuses across database, booking page, event calendar, homepage, countdowns and governance documents.
5. Add a clear distinction between expression of interest, booking request, confirmed booking, payment and issued ticket.

### P1 — Clarify the public product
1. Make AFRICA SPECTACLE the permanent parent brand; the Kenya edition is the current flagship, not the whole platform.
2. Rebuild the homepage around the visitor's first questions: what is AFRICA SPECTACLE, what is the current spectacle, what does the host country offer, how can I participate, and how can my organisation engage?
3. Establish six clear journeys: Discover Africa; The Spectacle/Events; Country Showcase; Stories/Media; Opportunities; Participate/Partner.
4. Retain the migration as the Kenya 2027 anchor and strengthen the wider Kenyan story around it.

### P2 — Build the missing national showcase and ecosystem
1. Country and region master data; county/region profile system.
2. Sector, institution, enterprise, product, production, export, innovation and achievement catalogue.
3. Evidence/provenance and editorial verification workflow.
4. Organisation profile claim, verification and partner workspace.
5. Exhibition, sponsor, media and institutional participation workflow.
6. Investment project and enquiry workflow.

### P3 — Operationalise media, event and commercial capabilities
1. Global Spotlight CMS and media rights register.
2. Event programme, venue, capacity, volunteer, incident and operations workflows.
3. Booking request → confirmation → payment → pass → check-in state machine, only after commercial/legal/provider approval.
4. Travel provider verification and service inventory.
5. Actual impact data collection and reporting.

### P4 — Quality and release readiness
1. Add automated unit/integration/E2E tests.
2. Run browser checks on desktop and mobile for every public route and the critical application journeys.
3. Accessibility, keyboard, focus, contrast and screen-reader checks.
4. Performance and image/map loading checks.
5. Test role boundaries, anonymous access and service-only Edge Function paths.
6. Produce a dated release acceptance report before merge/deployment.

## 9. Recommended public information architecture

1. **Discover Africa** — countries, regions, destinations, natural phenomena and experiences.
2. **The Spectacle** — current edition, future editions, programme, attendance and event operations.
3. **Country Showcase** — people, culture, nature, industries, capabilities, achievements and opportunities of the host country.
4. **Africa Stories** — Global Spotlight, documentaries, regional explorations, people and media.
5. **Opportunities** — enterprise, investment, trade, exhibitions and institutional connections.
6. **Participate** — public campaigns, schools, communities, visitors, contributors and ambassadors.
7. **Partner with us** — governments, institutions, sponsors, media, tourism operators and businesses.
8. **About** — mission, founding principles, governance, team, contact and policies.

The exact top navigation can remain compact; these are product journeys and content domains, not a requirement to expose eight equal-weight navigation items.

## 10. Audit decision

**Preserve:** current Vite/React/TypeScript stack, Supabase project, migration intelligence, destination vote governance, host-bid controls, data-gap register, existing route components and useful operational schemas.

**Improve:** brand hierarchy, homepage clarity, route grouping, country showcase depth, CMS, organisation onboarding, verification and public data quality.

**Build:** African country catalogue, comprehensive Kenya national showcase, investment opportunity workflow, partner/exhibitor portal, editorial CMS/media rights, real impact collection, operational booking/ticket lifecycle and automated browser tests.

**Do not do:** restart the platform, migrate to Next.js without a measured requirement, disable RLS, publish unverified seeded records, open the public vote prematurely, imply proposed hosts are confirmed, claim live migration tracking, or represent booking requests as paid tickets.

**Change control:** This audit is documentation only. It does not merge PR #9, deploy the site, open the public vote, enable live email, activate payment collection or publish unverified content. Those remain separate approval and release decisions.
