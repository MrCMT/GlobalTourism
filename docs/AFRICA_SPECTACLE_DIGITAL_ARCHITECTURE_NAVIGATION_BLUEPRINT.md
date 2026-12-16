# AFRICA SPECTACLE — Digital Architecture & Navigation Blueprint

**Status:** Approved architecture · implementation reference  
**Scope:** Public information architecture, navigation and URL ownership  
**Implementation branch:** `feat/kenya-spectacle-bookings-payments`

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

1. **AFRICA SPECTACLE** — institutional overview, founding declaration, host nations and official host channels.
2. **Discover Africa** — pan-African themes and discovery pathways.
3. **Countries** — all-country index and permanent country profiles.
4. **Editions & Events** — global editions calendar and individual national editions.
5. **Stories & Media** — editorial stories, media centre and MOTHERLAND.
6. **Participate** — visitor, partner, sponsor, media, institutional and contribution pathways.

Kenya destinations, Kenya culture, Kenya enterprise, Kenya travel and the Kenya chapter of the Great Migration belong under the Kenya country profile. They must not be presented as pan-African categories.

## 4. Canonical public routes

### Institution
- `/` — AFRICA SPECTACLE gateway
- `/africa-spectacle` — institutional overview
- `/founding-story` — founding declaration

### Countries
- `/countries` — country index
- `/countries/:countrySlug` — reusable permanent country profile
- `/countries/kenya/places` — Kenya destinations
- `/countries/kenya/culture` — Kenya culture and food
- `/countries/kenya/business` — Kenya business and enterprise
- `/countries/kenya/travel` — travel to Kenya
- `/countries/kenya/living-planet/great-migration` — Great Migration knowledge and Kenya chapter

### Editions and events
- `/editions` — pan-African global editions calendar
- `/editions/kenya-2027` — THE KENYA EXPERIENCE 2027
- `/editions/kenya-2027/calendar` — three-day edition framework
- `/editions/kenya-2027/attend` — attendance information
- `/editions/kenya-2027/register` — registration / expression-of-interest pathway
- `/editions/kenya-2027/travel` — edition travel information
- `/editions/kenya-2027/media` — edition media information
- `/editions/kenya-2027/partners` — edition partner information

### Stories, media and participation
- `/stories` — Africa editorial and visual stories
- `/media` — official media centre and cleared media assets
- `/motherland` — recurring MOTHERLAND editorial property
- `/participate` — participation pathways
- `/participate/partners` — partner and sponsor enquiries
- `/contact` — contact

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

- The six approved primary navigation destinations appear consistently on desktop and mobile.
- The homepage offers direct country selection and edition/event selection.
- Country selection resolves to the matching permanent country profile.
- Kenya destinations and country-specific content are not in the pan-African Discover Africa dropdown.
- The Kenya country profile links to, but is not merged with, THE KENYA EXPERIENCE 2027.
- The global editions calendar is distinct from the Kenya three-day edition calendar.
- THE KENYA MOMENT is presented as the Saturday signature presentation on 24 July 2027.
- All legacy URLs redirect to their canonical destination.
- Internal navigation and footer links use canonical URLs.
- Route-contract tests, TypeScript, lint and production build pass.
- Desktop and mobile browser journeys are tested before visual sign-off. Source-level checks alone are not visual QA.
