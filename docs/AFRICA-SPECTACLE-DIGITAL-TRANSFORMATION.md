# AFRICA SPECTACLE — Digital Transformation Blueprint

**Status:** Development direction  
**Master brand:** AFRICA SPECTACLE  
**Master line:** The World Comes to Witness Africa.  
**Permanent founding home:** Kenya  
**Inaugural expression:** The Great Kenya Experience — 2027

## 1. Digital product mandate

Transform the website from an inaugural-event information site into the authoritative digital home of a permanent Kenyan-founded global brand. The brand identity remains constant; editions, stories, participants and partners can grow over time.

The golden African emblem is the master visual signature. Use it consistently in the header, footer, favicon, branded page backgrounds, media, loading states, event passes and partner materials. Gold should be luminous and premium, balanced by obsidian, forest green and warm ivory. Avoid excessive gold surfaces that reduce readability or accessibility.

## 2. Experience principles

- Master brand prominence: AFRICA SPECTACLE must be more prominent than an individual edition.
- Story-led: the Great Migration is the inaugural 2027 story, not the entirety of the permanent brand.
- Five spectacle pillars: THE LIVING PLANET; PEOPLE & CIVILISATIONS; HUMAN EXCELLENCE & INNOVATION; DISCOVERY & EXPERIENCE; GLOBAL SPECTACLE.
- Global access: responsive mobile-first experience, accessible controls, clear language options and performance-conscious media.
- Trust: distinguish confirmed facts, proposals, applications, partners and planned activities.
- Conservation integrity: never promise sightings or fixed-date crossings; protected-area access remains subject to authorities and permits.
- Privacy and security: least privilege, RLS, server-side validation, consent and no public service-role keys.

## 3. Digital product roles

1. Executive Product Owner — protects the brand proposition, priorities and acceptance criteria.
2. Brand Director — governs identity, naming, voice, imagery and partner brand use.
3. Experience Architect — maps visitor, participant, media, partner and institutional journeys.
4. UX/UI Design Lead — maintains design tokens, responsive patterns, accessibility and interaction quality.
5. Creative Director — directs photography, film, motion and sonic identity.
6. Frontend Engineering Lead — implements reusable React components and page systems.
7. Backend/Data Architect — owns Supabase schema, data contracts, migrations and integrity.
8. Security & Privacy Lead — reviews RLS, Auth, secrets, consent, retention and abuse controls.
9. Integration Engineer — manages email, payments, maps, media and third-party services only after approval.
10. Content & Editorial Director — controls factual accuracy, publication workflow and media rights.
11. Tourism & Destination Data Steward — verifies operators, destinations and travel information.
12. Wildlife Intelligence Editor — ensures responsible, sourced migration information.
13. QA & Accessibility Lead — tests journeys, devices, forms, browsers and WCAG-aligned patterns.
14. DevOps/Release Manager — controls CI, environments, backups, monitoring and release gates.
15. Analytics & BI Lead — defines metrics, consent-based analytics and impact reporting.
16. Growth & Community Lead — coordinates social, campaigns, ambassadors and audience development.

## 4. Target digital architecture

- Public brand website and editorial experience.
- Edition and programme catalogue.
- Destination, culture and enterprise discovery.
- Migration intelligence and observation workflows.
- Visitor, partner, sponsor, media and institutional application pathways.
- Authenticated role-based administration.
- Partner and sponsor workspace.
- Media library and rights register.
- Registration, attendance and impact reporting.
- Consent-aware analytics and campaign attribution.

## 5. Platform release gates

### Gate A — Brand and public experience
Approve identity, navigation, responsive layouts, page hierarchy, content, accessibility and licensed media.

### Gate B — Core journeys
Complete and test all five application pathways: visitor, partner, sponsor, media and institution. Confirm validation, consent, reference generation, rate limiting, review workflows and role permissions.

### Gate C — Operational integrations
Only enable SMTP, payments, booking or external partner integrations after provider configuration, credentials, legal terms, sandbox tests and explicit approval.

### Gate D — Security and quality
Keep RLS enabled. Verify every exposed table's policies, Edge Function validation, Auth roles, storage rules, secrets handling, dependency audit, error handling and backups. Never place service-role or secret keys in frontend code.

### Gate E — Release
Run typecheck, lint, production build, automated tests, mobile/desktop browser checks, accessibility review, performance checks and smoke tests. Publish a release report. Production deployment and PR merge require explicit owner approval.

## 6. Current implementation notes

The shared shell provides the global announcement strap, navigation, footer, social sharing dock and ambient brand watermark. The master logo is an SVG gold Africa emblem. The public homepage should lead with AFRICA SPECTACLE as the permanent identity and present the Great Migration as the 2027 inaugural story.

The existing Supabase project includes campaigns, editions, counties, organisations, destination and tourism data, migration intelligence, media items, public-interest applications and related operational tables. RLS is enabled on the inspected public tables. Do not disable RLS or create fictitious authentication users to simplify testing.

## 7. Outstanding verification

- The actual welcome video binary was not confirmed in the public Storage bucket; do not publish its metadata until the object is uploaded and verified.
- The existing social dock is a sharing dock, not proof that official social accounts exist.
- Verify official mailbox, email delivery, payment provider and booking integrations before claiming they are operational.
- Validate all current routes and content before launch.
- Review Supabase security advisories, including leaked-password protection configuration and the two RLS-enabled/no-policy findings, before production readiness.


## 8. Founding Declaration content architecture (11 December 2026)

The Founding Declaration's regional story framework and five spectacle pillars are stored in Supabase tables:

- `public.founding_story_regions`: five editorial region records, ordered and published with a title, geographic frame, description, image URL and alternative text.
- `public.founding_story_pillars`: five ordered pillar records with description, image URL, alternative text and a constrained icon key.

The React page loads published records through the public Supabase client and retains bundled fallback content if a query fails. Both tables have RLS enabled. Anonymous and authenticated clients receive SELECT only, with policies limited to published records. Browser-side INSERT, UPDATE and DELETE are not granted. Content is changed through reviewed migrations until an editorial CMS, role model, audit history, media-rights workflow and publication approvals are designed.

The five regions are a creative storytelling framework, not rigid political/cultural boundaries or a statement of confirmed participation. Regional imagery and the Motherland montage are illustrative editorial photography. Image source, geographic accuracy, model/property releases and commercial-use rights must be reviewed and recorded before paid campaign or final launch use.
