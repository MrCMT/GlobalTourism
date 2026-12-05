# AFRICA SPECTACLE — Digital Platform Implementation Plan

## Product identity

- Master brand: AFRICA SPECTACLE
- Flagship: THE GREAT KENYA EXPERIENCE
- Edition: INAUGURAL 2027
- Event format: Friday, Saturday and Sunday (exact dates remain configurable and unapproved)
- Core story: the Great Wildebeest Migration in the shared Serengeti–Mara ecosystem, with Kenya's people, culture, destinations and productive economy as the wider experience.

## Engineering guardrails

1. Preserve the existing Vite + React + TypeScript application and Supabase project.
2. Treat the live Supabase schema, identifiers, RLS policies and existing migrations as authoritative until reconciled with repository migrations.
3. Never disable RLS, expose a service-role key in browser code, or grant anonymous writes to operational tables.
4. Public pages may query only records already approved for public reading by existing RLS policies.
5. Do not fabricate registrations, payments, attendance, wildlife observations, confirmed programme activities, verified providers, sponsors, endorsements or impact statistics.
6. Keep event dates configurable. Do not hard-code July 2027 or publish a countdown before dates are approved.
7. Event registration is not permission to enter a national park, reserve or conservancy.
8. The Great Migration is transboundary. Do not imply that it belongs exclusively to Kenya or promise a river crossing on a fixed date.
9. All media must carry documented ownership, licence, attribution, permitted usage, captions and accessibility text.
10. Treat performance, accessibility, mobile usability, privacy and security as release requirements.

## Delivery roadmap

| Workstream | Scope | Current state |
|---|---|---|
| Foundation & brand | AFRICA SPECTACLE identity, SVG mark, metadata, responsive navigation and footer | Initial implementation on feature branch |
| Cinematic opening | Ten-second Canvas fireworks reveal, brand reveal, reduced-motion handling and skip control | Implemented in feature branch; browser QA pending |
| Migration film hero | Full-bleed video-ready hero, muted autoplay, sound control, poster and fallback | Implemented in feature branch; licensed film asset still required |
| Migration explorer | Canonical /migration route, legacy /explore redirect, MapLibre basemap and attribution | Implemented in feature branch; production tile provider configuration recommended |
| Great Experience | Friday/Saturday/Sunday framework, programme status and published activities feed | Initial page implemented; published programme currently empty |
| Discover Kenya | Editorial destination discovery and destination verification roadmap | Initial page implemented; catalogue publication/anonymous access needs review |
| Culture & Food | Culture pillars and verified exhibitor feed | Initial page implemented; no verified public exhibitors currently available |
| Business & Opportunities | Economic sectors and verified organisation feed | Initial page implemented; public directory currently has no verified entries |
| Attend | Active visitor categories, registration readiness and protected-area access disclaimer | Initial page implemented; no active registration types currently available |
| Travel & Stay | Approved accommodation and transport feeds | Initial page implemented; no approved transport/accommodation listings currently available |
| Media & Updates | Published announcements and rights-cleared media feed | Initial page implemented; no public media assets or announcements currently available |
| Partners | Partnership pathways and verified organisation feed | Initial page implemented; no partners are represented as confirmed |
| Intelligence | Migration science, species, cycle, habitats, threats, evidence and bulletins | Existing pages retained; further source-quality and map work required |
| Participation | Authentication, observations and visitor journeys | Existing features retained; registration workflow requires secure backend review |
| Administration | Role-based editorial workflow, approvals, audit trails and reporting | Further implementation required |
| Quality & launch | Automated tests, build/typecheck, accessibility, performance, security, deployment and operational runbooks | Pending execution in a build-capable environment |

## Important live Supabase observations

- The project is active and has 30 applied migrations and 132 public tables.
- Public listing policies are status-gated (for example, approved tourism listings, published programme activities and rights-cleared published media).
- The 18 programme activities are currently draft.
- The only announcement is draft.
- There are no public media assets.
- All five registration types are inactive; visitor categories are active.
- The 30 destination catalogue records are currently unverified, draft and not public. The current destination catalogue SELECT policy is authenticated-only, not anonymous.
- Accommodation and tourism records are not to be treated as public/endorsed unless they satisfy the live approval policy.

These are workflow and data-readiness states, not reasons to manufacture content or weaken security.

## Immediate release acceptance criteria

- The opening sequence lasts approximately 10 seconds on standard motion settings and can be skipped.
- Reduced-motion preferences bypass the particle animation.
- The hero supports an approved video source, poster, mute/unmute and graceful fallback.
- The main migration navigation opens the actual explorer at /migration; /explore redirects to it.
- The map includes geographical context and visible attribution.
- Every new page is responsive and communicates its current publication/readiness state.
- No private/draft/unverified records appear in public listings.
- No unapproved date, partner, venue, price, access permission or wildlife claim is presented as confirmed.
- Supabase RLS remains enabled and no secret key enters the browser bundle.

## Release process

Work on a feature branch. Run typecheck, lint, production build, route smoke tests, RLS/public-data checks and responsive/accessibility review in a build-capable environment. Open a pull request for review; do not merge to main or apply database migrations until the changes and their effects have been reviewed.
