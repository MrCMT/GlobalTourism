# AFRICA SPECTACLE — Institutional Platform Blueprint

**Purpose:** Establish one coherent institutional product, operating model and public experience across the five core elements: the institution, the countries, the global calendar, participation and MOTHERLAND.  
**Working branch:** `feat/kenya-spectacle-bookings-payments`  
**Status:** Product architecture and implementation baseline; not a declaration that all services, country profiles, host agreements or events are operational.

## 1. Institutional proposition

**Master institution:** AFRICA SPECTACLE  
**Master line:** THE WORLD COMES TO WITNESS AFRICA.  
**Founding home:** Kenya  
**Inaugural national edition:** THE KENYA EXPERIENCE · 23–25 July 2027

AFRICA SPECTACLE is a permanent Africa-wide platform and recurring international showcase. It connects the continent's natural worlds, people, civilisations, cultures, destinations, knowledge, creativity, industries, achievements, institutions and opportunities with African and global audiences.

The Great Migration is the central natural story of the inaugural Kenya chapter. It is not the definition or limit of the institution. The platform complements, connects and amplifies the work of existing governments, public institutions, communities, businesses and cultural organisations; it does not replace their mandates.

**Institutional promise:** one shared platform through which Africa's national stories can be discovered, understood, experienced, contributed to and connected with the world.

## 2. The five connected public pillars

### A. AFRICA SPECTACLE — the institution

The institutional home must explain, in a single coherent narrative:
- What AFRICA SPECTACLE is and why it exists.
- Why Africa's story must be told in its full natural, human, cultural and contemporary dimensions.
- How the permanent platform relates to live editions, country collections, media and participation.
- The five editorial pillars: The Living Planet; People & Civilisations; Human Excellence & Innovation; Discovery & Experience; Global Spectacle.
- Its founding principles, governance, editorial standards, conservation responsibility and public accountability.

The brand is permanent; editions, hosts, campaigns and editorial collections are time-bound programme expressions.

### B. THE COUNTRIES — national stories

The public country catalogue is a 54-country working index grouped through five editorial regional lenses: Northern, Western, Central, Eastern and Southern Africa. These lenses are navigation aids, not rigid political, cultural or ecological boundaries.

A country collection is not a flag, a destination list or a tourism brochure. Its intended editorial record includes:
1. National identity, history, languages and institutions.
2. People, communities and civilisations.
3. Living planet, biodiversity, ecosystems and conservation.
4. Culture, heritage, food, arts, design and contemporary life.
5. Places, cities, destinations and visitor journeys.
6. Education, science, technology, agriculture, industry and enterprise.
7. Human achievement, creativity and innovation.
8. Public capabilities, organisations and investment or partnership opportunities.
9. Challenges, context and development priorities, handled with evidence and balance.
10. Sources, dates, rights, contributors, verification status and editorial history.

**Publication rule:** do not imply that every country profile is complete. A collection is public only after source verification, editorial review, rights clearance and approval. The current public database contains no published country-story collections; Kenya, South Africa and Ghana have unpublished collection records. The 54-country index is therefore a navigation foundation, not a completed country-story library.

### C. THE GLOBAL CALENDAR — continuous programme

The calendar has two distinct layers:
- **Global programme calendar:** the institutional rhythm of live editions, continuing country showcases, public engagement and preparation for future hosts.
- **Edition calendar:** exact dates, venues, sessions, visitor information and operational details for a specific confirmed or planned edition.

The July–December operating framework:
- **July:** host edition and global opening; the host nation's continuing story begins.
- **August:** country remains in the Global Spotlight; follow-up and collection development.
- **September:** documentary deep-dives, regional exploration and verified destination stories.
- **October:** pan-African discovery, schools, communities and public participation.
- **November:** next-host engagement, bid review, feasibility and readiness work.
- **December:** intended second-edition window from 2028, only where host and delivery are formally confirmed; otherwise continue the showcase and close the annual record.

January–June remains an active preparation period: research, country content, institutional engagement, bids, feasibility, funding, partners, safety, conservation, visitor planning and production.

This is a programme operating model, not a claim that six monthly public events are already scheduled. The public calendar must distinguish approved dates from programme windows and proposed concepts. The existing `/calendar` remains the Kenya 2027 three-day edition calendar; `/global-calendar` is the institutional programme view.

### D. THE PARTICIPATION SYSTEM — a governed public and institutional journey

Participation is a connected system with separate permissions and outcomes:

| Pathway | Who it serves | What it does | What it does not imply |
|---|---|---|---|
| Discover / contribute | Public, communities, schools, researchers | Discover and submit story leads or expressions of interest | Publication or endorsement |
| Visitor | Individual and group visitors | Ask questions and request attendance information | Ticket, booking confirmation or reserve permit |
| Partner / sponsor | Businesses, funders and delivery partners | Submit proposals and capability information | Contract, accreditation or sponsorship award |
| Media | Broadcasters, journalists, creators and production teams | Submit coverage and production enquiries | Media accreditation or rights |
| Institution | Governments, counties, universities and associations | Establish institutional contact and participation proposals | Government endorsement or formal partnership |
| Official national host bid | Pre-authorised national representatives | Submit confidential host candidature | Host selection or guaranteed edition |
| Public destination vote | Verified public participants | Provide an advisory preference when the campaign is open | Binding host selection or government consent |

The official bid route is restricted to representatives authorised by the Secretariat. Public voting is advisory and only opens after shortlist, dates, rules, verified email, abuse controls and governance approval are ready. Host selection remains subject to institutional consent, local consultation, safety, environmental integrity, operational readiness and formal agreement.

The visitor journey must connect discovery → edition information → calendar → travel and accessibility information → attendance request/registration → confirmation and terms → ticket/pass only when the relevant system is operational → arrival and check-in → post-visit communication. Current booking requests are requests for review, not tickets or completed bookings. Protected-area entry is separate and remains subject to competent authorities and operators.

### E. MOTHERLAND — recurring editorial property

MOTHERLAND is a distinctive recurring editorial and cultural property within AFRICA SPECTACLE, not a standalone campaign microsite disconnected from the institution.

Its central idea is **Mother Nature. Motherland. Humanity.** It honours women and motherhood while recognising women's contribution across generations, countries, cultures, professions and lived experiences. It must include mothers, daughters, grandmothers, caregivers, teachers, farmers, scientists, artists, entrepreneurs, builders and leaders; it must not reduce women to one age, appearance, culture, role or traditional visual shorthand.

The existing six-chapter editorial experience is a foundation. The recurring programme requires:
- an annual editorial theme and commissioning calendar;
- year-round stories and a recurring flagship release;
- contributor consent, safeguarding and image/film rights;
- geographic, generational and professional diversity;
- a clear relationship to Mother Nature, the living planet, care, inheritance, creativity and human possibility;
- measurable participation and a lasting archive.

## 3. One institution: shared architecture

The five pillars should share:
- One brand system, navigation and design language.
- One country and edition identity model.
- One editorial taxonomy and source/rights register.
- One publication and verification workflow.
- One audience account and consent framework where appropriate.
- One participation intake and review model, with pathway-specific permissions.
- One calendar and programme status model.
- One media library and rights-management process.
- One analytics and impact framework.
- One accountable governance and operational structure.

Do not create separate data silos or overlapping page families for each pillar. Reuse canonical entities and services; pages should be views over the same governed records.

## 4. Existing technical foundations to preserve

The current Supabase project already contains relevant structures including:
- `africa_spectacle_host_cycles`, `editions`, `country_story_collections`, `country_story_episodes`;
- `africa_regions`, `founding_story_regions`, `founding_story_pillars`;
- `global_campaign_activations`, `campaigns`, `marketing_campaigns`;
- `destination_vote_campaigns`, `destination_vote_options`, `destination_votes`;
- `host_country_bid_authorizations`, `host_country_bids`, `host_country_bid_decisions`, `host_country_bid_documents`;
- `public_intake_applications`, `event_booking_requests`, registrations and visitor operations;
- `media_assets`, `media_items`, press releases and announcements;
- destination, tourism, organisation, county, migration-intelligence, safety and impact records.

Preserve these canonical domains. Do not create duplicate country, edition, event, media or participation tables without a schema and dependency review. Do not seed fictional country facts, partners, public programmes, votes, bids, ticket sales or confirmed host arrangements.

## 5. Governance and trust requirements

Every public record that could influence a visitor, investor, partner or institution should carry the appropriate:
- source and source date;
- owner / submitting organisation;
- review and approval status;
- publication status and dates;
- rights and consent metadata;
- geographic scope and limitations;
- last-reviewed date and next-review trigger;
- correction and withdrawal history.

Use distinct status vocabularies for content, host lifecycle, partner verification, booking, media rights and vote campaigns. Never reuse a generic `approved` label to imply a different type of approval.

Host lifecycle: identified → proposed → exploratory engagement → feasibility → formal engagement → confirmed → preparing → live → completed → legacy. Confirmation requires a legally valid written authorisation and a publicly shareable official confirmation reference. A public card is not the evidence.

Editorial governance must preserve independence between verified information, contributor opinion, sponsored content and official statements. Sponsorship cannot purchase editorial conclusions.

## 6. Essential institutional systems beyond the five public pillars

The platform also requires:
1. **Institutional governance:** legal identity, board/advisory decision rights, delegation, conflicts, records, risk and complaints.
2. **Finance and commercial controls:** budgets, restricted funds, sponsor benefits, procurement, contracting, reconciliation, tax and audit.
3. **Safety and duty of care:** risk register, safeguarding, emergency response, incident escalation, insurance and visitor accessibility.
4. **Conservation and community safeguards:** carrying capacity, wildlife welfare, community consent, local benefit and environmental review.
5. **Media and intellectual property:** commissioning, releases, licences, music and footage rights, attribution, embargoes and takedown controls.
6. **Data protection and cybersecurity:** lawful basis, consent, minimisation, retention, access controls, incident response, RLS and least privilege.
7. **Editorial and data operations:** country research, fact checking, translation, localisation, corrections and content maintenance.
8. **Audience and distribution:** owned digital gateway, email/CRM only after approval, social channels, broadcast and syndication partnerships.
9. **Technology and service reliability:** accessibility, performance, backups, monitoring, integration controls, release management and recovery.
10. **Measurement and legacy:** reach, participation quality, visitor outcomes, local supplier/community benefit, media impact and post-edition reporting.

These are institutional capabilities, not optional website extras.

## 7. Canonical public navigation

The main navigation should make the institutional system legible:
- **AFRICA SPECTACLE** — platform overview, founding declaration and principles.
- **Countries** — 54-country index, regional lenses and published country collections.
- **The Spectacle** — editions, Global Calendar, Global Spotlight and host programme.
- **Stories** — visual stories, MOTHERLAND and media.
- **Participate** — visitor, partner, sponsor, media and institution pathways; public vote and official bid routes remain clearly differentiated.
- **About** — governance, responsible tourism, contact, privacy and terms.

The Kenya 2027 calendar and visitor route remain accessible as edition-specific journeys, not the whole institutional calendar.

## 8. Delivery sequence and acceptance gates

### Gate 1 — Institutional coherence
- Master identity, proposition and editorial pillars are consistent across homepage, platform page, navigation and all public pathways.
- Visitors can explain the relationship between the permanent platform and the Kenya inaugural edition.
- No unconfirmed future host, partner or public activity is presented as fact.

### Gate 2 — Countries
- The 54-country index is navigable and grouped through five editorial regional lenses.
- Each country has a canonical profile/collection lifecycle and source/rights fields.
- Published national stories are substantive, current and reviewed; unpublished countries are clearly identified as in development.
- No country is represented by invented facts or generic placeholder content.

### Gate 3 — Global Calendar
- The July–December programme cycle and January–June preparation work are visible.
- Edition dates are sourced from canonical host-cycle/edition records.
- Proposed, confirmed, live and completed states are distinct.
- Public activations appear only when approved and scheduled.
- Kenya's three-day calendar remains separate and accurate.

### Gate 4 — Participation
- Each pathway has clear eligibility, data use, review owner, service level, status and next-step communication.
- Official bid authorization and confidential document handling are tested.
- Public vote safeguards and advisory status are visible; campaign remains closed until launch controls pass.
- Visitor request, confirmation, ticket/pass, payment and reserve access are never conflated.

### Gate 5 — MOTHERLAND
- Six-chapter editorial experience remains distinctive and connected to the master brand.
- Recurring commissioning, publication, consent, rights and archive workflows are defined.
- Representation spans generations, geographies, cultures and professions.

### Gate 6 — Institutional readiness
- Governance, finance, safety, conservation, privacy, media rights, accessibility, analytics and continuity controls have accountable owners.
- Typecheck, lint, build, regression, database integrity, security, accessibility and performance checks pass.
- Desktop and mobile journeys are browser-tested end-to-end.
- Release and deployment require explicit owner approval.

## 9. Current implementation baseline (16 December 2026)

### Implemented in this work session
- Added a 54-country working index across five editorial regions in `src/data/african-countries.ts`.
- Added `/countries`, which overlays the public host-cycle and published country-story records on that index. It explicitly distinguishes the index from completed national profiles.
- Added `/global-calendar`, with the July–December programme rhythm, January–June preparation, and host-cycle records read from Supabase.
- Added both routes to the application router.
- Added African Countries and Global Calendar to primary navigation and mobile quick links.
- Added the country catalogue to the homepage discovery pathways and linked the Global Calendar from the institutional introduction.
- Added regression assertions for the routes, navigation, regional groups and six-month cycle.

### Verified database context
- The live host-cycle table contains Kenya 2027 as the inaugural record; South Africa July 2028 and Ghana December 2028 are marked proposed, not confirmed.
- Three global campaign activation records are concepts with no scheduled dates.
- Three country story collections exist (Kenya, South Africa, Ghana), all unpublished in the inspected snapshot.
- One national edition record exists for Kenya 2027.
- Consequently, the new country index and programme calendar communicate the intended system without falsely claiming that national profiles or monthly public events are already complete.

### Still required
- Populate substantive country profiles through a governed research and editorial programme; do not bulk-publish empty profiles.
- Build a true canonical country-profile data model only after mapping current country, destination, organisation, story, source and region structures and avoiding duplication.
- Create an approved activity workflow and calendar publishing interface for `global_campaign_activations`; current concept records are not a public schedule.
- Connect visitor journey stages to operational communications, confirmation, capacity, ticket/pass and check-in only after those services are approved and tested.
- Formalise MOTHERLAND's recurring commissioning, rights and contributor-care process.
- Complete desktop/mobile browser QA and the wider security, privacy, accessibility, performance and operational readiness reviews.

**No PR merge, production deployment, host confirmation, vote launch, payment activation or destructive database change is authorised by this blueprint.**
