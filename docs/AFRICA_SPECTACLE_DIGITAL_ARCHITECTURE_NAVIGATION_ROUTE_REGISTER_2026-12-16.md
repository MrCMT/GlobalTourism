# AFRICA SPECTACLE — Digital Architecture, Navigation & Route Register
**Approved:** 16 December 2026  
**Implementation branch:** `feat/kenya-spectacle-bookings-payments`

## Institutional naming hierarchy
1. **AFRICA SPECTACLE** — the permanent Africa-wide institution and platform.
2. **Country profiles** — permanent national records, independent of event editions.
3. **National editions** — time-bound editions hosted by a country.
4. **THE KENYA EXPERIENCE 2027** — inaugural national edition, 23–25 July 2027.
5. **THE KENYA MOMENT** — signature Saturday presentation, 24 July 2027.

The Great Migration is a central natural attraction of the Kenya edition and a feature of the Kenyan chapter of the shared Serengeti–Mara ecosystem. It is not the identity of the institution or the whole edition. Wildlife movement and river crossings are not guaranteed on fixed dates.

## Canonical public routes

| Purpose | Canonical route |
|---|---|
| Institutional overview | `/africa-spectacle` |
| Founding declaration | `/founding-story` |
| Country directory | `/countries` |
| Reusable country profile | `/countries/:countrySlug` |
| Kenya country profile | `/countries/kenya` |
| Kenya places & destinations | `/countries/kenya/places` |
| Kenya culture & heritage | `/countries/kenya/culture` |
| Kenya business & enterprise | `/countries/kenya/business` |
| Kenya travel information | `/countries/kenya/travel` |
| Great Migration / Kenya living planet | `/countries/kenya/living-planet/great-migration` |
| Global editions calendar | `/editions` |
| Kenya national edition | `/editions/kenya-2027` |
| Kenya three-day calendar | `/editions/kenya-2027/calendar` |
| Kenya attendance information | `/editions/kenya-2027/attend` |
| Kenya registration request | `/editions/kenya-2027/register` |
| Africa stories | `/stories` |
| Media centre | `/media` |
| MOTHERLAND | `/motherland` |
| Participation | `/participate` |
| Partners & sponsors | `/participate/partners` |

## Compatibility redirects
Existing shared URLs are retained as redirects:
- `/experience` → `/editions/kenya-2027`
- `/calendar` → `/editions/kenya-2027/calendar`
- `/global-calendar` → `/editions`
- `/attend` → `/editions/kenya-2027/attend`
- `/book` → `/editions/kenya-2027/register`
- `/discover` → `/countries/kenya`
- `/culture` → `/countries/kenya/culture`
- `/business` → `/countries/kenya/business`
- `/travel` → `/countries/kenya/travel`
- `/migration` and `/explore` → `/countries/kenya/living-planet/great-migration`
- `/partners` → `/participate/partners`
- `/visual-stories` → `/stories`

## Navigation model
- **AFRICA SPECTACLE** — institutional overview, founding declaration, host nations and governance pathways.
- **Discover Africa** — pan-African discovery themes and country directory. Kenya-only destinations, culture and enterprise are not presented as pan-African categories.
- **Countries** — permanent country directory and country profiles.
- **Editions & Events** — global editions calendar and national edition journeys.
- **Stories & Media** — editorial stories, media centre and MOTHERLAND.
- **Participate** — participation, partnerships and contact.

The homepage hero provides two direct discovery controls: choose a country or choose an edition/event. Only the Kenya 2027 edition and global editions calendar are presented as available edition destinations at this stage.

## Data and publication rules
- The country directory remains a 54-country working index, not a claim that 54 complete country profiles are published.
- Country profiles reuse the existing published `country_story_collections` source. No new country database tables are introduced in this refactor.
- Kenya's existing content modules are routed under its permanent profile or the Kenya 2027 edition according to their purpose.
- A country profile remains active after an edition ends; an edition can be archived independently.
- Proposed host cycles, proposed dates and draft programme content must retain their existing status labels. No unconfirmed hosts, partners, programme details or visitor arrangements are promoted to confirmed status.

## Implementation and release boundaries
This register records the approved route architecture. Source-level changes do not constitute desktop/mobile browser QA, database schema verification, production release or deployment. Preserve the existing development branch and pull request. Do not merge or deploy without explicit approval.
