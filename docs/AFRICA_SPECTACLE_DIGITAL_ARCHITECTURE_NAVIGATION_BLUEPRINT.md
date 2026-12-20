# AFRICA SPECTACLE — Digital Architecture & Navigation Blueprint

**Status:** Approved architecture · implementation reference  
**Scope:** Public information architecture, navigation and URL ownership  
**Implementation branch:** `feat/digital-gateway-proposal-experience`

## 1. Governing separation

The public platform has three distinct content levels:

1. **AFRICA SPECTACLE — permanent institution.** The Africa-wide platform, its founding declaration, governance, participation model and global programme.
2. **Countries — permanent national profiles.** A continuing record of each country, independent of whether it hosts an edition. A country profile is not an event page or a tourism-only listing.
3. **Editions & Events — time-bound national editions.** A reusable event structure for each formally approved host and edition. Kenya 2027 is the inaugural edition.

The Great Migration is the central natural attraction of the inaugural Kenya chapter. It is a transboundary Serengeti–Mara ecosystem phenomenon and must not define or narrow the permanent AFRICA SPECTACLE identity.

## 2. Approved naming

| Layer | Canonical name | Role |
|---|---|---|
| Institution | **AFRICA SPECTACLE** | Permanent Africa-wide platform |
| Country | **KENYA** | Permanent country profile |
| National edition | **THE KENYA EXPERIENCE 2027** | Inaugural edition, 23–25 July 2027 |
| Signature presentation | **THE KENYA MOMENT** | Saturday, 24 July 2027 |

The edition date is a published planning date. Specific programme items, venues, partners, services and wildlife encounters must not be represented as confirmed without the relevant approval and evidence.

## 3. Primary navigation

The approved desktop navigation has five compact groups, with no more than four destinations in each dropdown:

1. **Discover Africa** — the 54-country index, permanent country profiles, destinations and experience discovery.
2. **Kenya 2027** — the inaugural national edition, its three-day programme, attendance and travel.
3. **The Global Calendar** — the continental edition cycle, public host-nation register, national bids and public destination vote.
4. **MOTHERLAND** — the recurring Mother Nature, Motherland and humanity editorial property.
5. **Take part** — attendance, tickets and participation, partnership enquiries and the media centre.

The gold emblem and stacked AFRICA / SPECTACLE identity remain the home link. The top strip remains limited to “23–25 July 2027 · THE KENYA EXPERIENCE” and the language selector. The global calendar is a primary destination, not a secondary anchor.

Kenya destinations, Kenya culture, Kenya enterprise, Kenya travel and the Kenya chapter of the Great Migration belong under the Kenya country profile. They must not be presented as pan-African categories.


## 3A. Frozen visual rule — no eyebrow labels

No page, section, hero, card group or editorial block may use eyebrow/kicker text or eyebrow labels above its heading. This is a platform-wide frozen design rule across AFRICA SPECTACLE, all permanent country profiles and every national edition. Use the heading and its supporting sentence directly; do not replace removed eyebrows with another small uppercase overline, category kicker or decorative label. Functional metadata inside cards, captions, navigation labels and form labels remain distinct and may be retained where they serve a genuine information or accessibility purpose.

## 4. Canonical public routes

### Institution and story
- `/` — AFRICA SPECTACLE gateway
- `/africa-spectacle` — institutional overview
- `/founding-story` — founding declaration and Africa’s story

### Countries and discovery
- `/countries` — 54-country index
- `/countries/:countrySlug` — reusable permanent country profile
- `/countries/kenya/places` — Kenya destination discovery
- `/countries/kenya/places/:destinationSlug` — destination detail
- `/countries/kenya/experiences` — Kenya experience explorer
- `/countries/kenya/experiences/:experienceSlug` — experience detail
- `/countries/kenya/plan` — Kenya travel planner
- `/countries/kenya/culture` — Kenya culture and food
- `/countries/kenya/business` — Kenya business and enterprise
- `/countries/kenya/travel` — permanent country travel information
- `/countries/kenya/living-planet/great-migration` — Great Migration knowledge and Kenya chapter

### Kenya national edition
- `/editions/kenya-2027` — THE KENYA EXPERIENCE 2027
- `/editions/kenya-2027/calendar` — three-day programme framework and published activities
- `/editions/kenya-2027/attend` — attendance information and registration pathways
- `/editions/kenya-2027/tickets` — approved ticket categories and participation terms
- `/editions/kenya-2027/register` — attendance request / expression of interest
- `/editions/kenya-2027/travel` — edition travel and stay information
- `/editions/kenya-2027/media` — edition media and broadcast information
- `/editions/kenya-2027/partners` — edition partner and sponsorship information

### Global calendar and host nations
- `/editions` — pan-African global calendar
- `/host-nations` — public host-cycle register and national candidature process
- `/host/bid` — restricted official national bid channel
- `/vote/next-africa-destination` — public destination vote, when a campaign is open

### Participation, stories and media
- `/participate` — visitor, partner, sponsor, media and institutional pathways
- `/participate/partners` — partnership and investment enquiries
- `/motherland` — recurring MOTHERLAND editorial property
- `/stories` — films and visual stories
- `/media` — media centre, announcements and rights-cleared assets
- `/contact` — public contact and institutional access

Administrative, authentication, observation and intelligence routes remain separate from the public institutional navigation.

### 21-page implementation register

| # | Approved page | Canonical route | Current implementation status |
|---:|---|---|---|
| 1 | Explore Africa | `/countries` | Implemented; signed off |
| 2 | Country Profile | `/countries/:countrySlug` | Implemented; focused Kenya intro refinement, visual review pending |
| 3 | Destination Discovery | `/countries/kenya/places` | Implemented; visual review pending |
| 4 | Destination Detail | `/countries/kenya/places/:destinationSlug` | Implemented; visual review pending |
| 5 | Experience Explorer | `/countries/kenya/experiences` | Implemented; visual review pending |
| 6 | Experience Detail | `/countries/kenya/experiences/:experienceSlug` | Implemented; visual review pending |
| 7 | Travel Planner | `/countries/kenya/plan` | Implemented; visual review pending |
| 8 | Kenya Experience 2027 | `/editions/kenya-2027` | Implemented; visual and editorial sign-off pending |
| 9 | Kenya 2027 Programme | `/editions/kenya-2027/calendar` | Implemented; published activities remain empty until approved |
| 10 | Attend & Registration | `/editions/kenya-2027/attend` | Implemented; attendance intake remains gated pending Edge Function deployment and tests |
| 11 | Tickets & Participation | `/editions/kenya-2027/tickets` | Implemented; ticket categories remain inactive |
| 12 | Accommodation & Travel | `/editions/kenya-2027/travel` | Implemented; provider listings remain pending approval |
| 13 | Media & Live Experience | `/editions/kenya-2027/media` | Implemented; broadcast is a concept, no live stream published |
| 14 | Global Calendar | `/editions` | Implemented; host cycles shown according to publication status |
| 15 | Host Nations & Bids | `/host-nations` | Implemented; proposed hosts are not represented as confirmed |
| 16 | Global Participation | `/participate` | Implemented; public intake is separate from attendance requests |
| 17 | MOTHERLAND | `/motherland` | Implemented; content and media rights review pending |
| 18 | Africa’s Story | `/founding-story` | Implemented; editorial sign-off pending |
| 19 | Partners & Investment | `/participate/partners` | Implemented; no unapproved sponsor packages published |
| 20 | Media Centre | `/media` | Implemented; only published, rights-cleared assets appear |
| 21 | Contact & Institutional Access | `/contact` | Implemented; mailbox delivery and external link verification pending |

**Important:** “Implemented” means the route and page code exist. It does not mean the page has passed visual acceptance, that its content is fully populated, or that its related event operations are approved. The current AI Studio preview must be pulled from the latest GitHub branch before visual testing.

## 5. Compatibility policy

Legacy public URLs remain available as redirects to canonical routes. Do not remove these redirects during the navigation refactor; old campaign links, QR codes, bookmarks and search results may still use them.

| Legacy URL | Canonical destination |
|---|---|
| `/experience` | `/editions/kenya-2027` |
| `/calendar` | `/editions/kenya-2027/calendar` |
| `/global-calendar` | `/editions` |
| `/attend` | `/editions/kenya-2027/attend` |
| `/book` | `/editions/kenya-2027/register` |
| `/discover` | `/countries/kenya` |
| `/culture` | `/countries/kenya/culture` |
| `/business` | `/countries/kenya/business` |
| `/travel` | `/countries/kenya/travel` |
| `/migration`, `/explore` | `/countries/kenya/living-planet/great-migration` |
| `/partners` | `/participate/partners` |
| `/visual-stories` | `/stories` |

New internal links should use canonical URLs. Compatibility redirects are for legacy inbound traffic, not a substitute for canonical navigation.

## 6. Content and data rules

- The 54-country index is a navigation framework; it does not imply 54 complete, verified country profiles.
- A country profile remains active independently of any edition hosted by that country.
- Host countries, dates, programme items and partnerships are shown as confirmed only when the relevant records and approvals support that status.
- The global calendar distinguishes the programme rhythm from formally confirmed public events.
- Kenya edition information remains separate from Kenya's permanent national profile.
- Media is published only with documented source, attribution, rights and publication status.
- Do not create duplicate country, event or media tables solely to support this route refactor. Reuse the existing canonical data model after dependency and schema review.
- No payment, booking, email delivery, voting launch or live host commitment is activated by this navigation work.

## 7. Acceptance criteria

- The five approved primary navigation groups appear consistently on desktop and mobile; each dropdown stays focused and compact.
- The homepage offers direct country selection and edition/event selection.
- Country selection resolves to the matching permanent country profile.
- Kenya destinations and country-specific content are not in the pan-African Discover Africa dropdown.
- The Kenya country profile links to, but is not merged with, THE KENYA EXPERIENCE 2027.
- The Global Calendar is a primary navigation destination and remains distinct from the Kenya three-day edition calendar.
- Host-nation proposals are displayed only when marked public; formal host selection remains distinct from advisory public voting.
- Ticket categories and fees appear only when active and approved for the Kenya 2027 edition.
- The public media centre displays only published, rights-cleared media; broadcast concepts are not presented as live streams.
- THE KENYA MOMENT is presented as the Saturday signature presentation on 24 July 2027.
- All legacy URLs redirect to their canonical destination.
- Internal navigation and footer links use canonical URLs.
- Route-contract tests, TypeScript, lint and production build pass.
- Desktop and mobile browser journeys are tested before visual sign-off. Source-level checks alone are not visual QA.
