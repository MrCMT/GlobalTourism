# AFRICA SPECTACLE — First Global Destination Vote Shortlist

**Campaign:** THE WORLD CHOOSES — Africa Destination Vote  
**Purpose:** Prepare a geographically balanced set of destination proposals for public consideration of a future AFRICA SPECTACLE edition.  
**Status:** Internal editorial shortlist; all ten records are stored as private database candidates and remain unpublished.

## Selection approach

The first proposed ballot contains two destination concepts from each of the African Union's five geographic regions: North, West, Central, East and Southern Africa. This is a representation rule for the first ballot, not a ranking of countries or destinations.

The initial evidence screen uses recognised heritage or conservation assets and, where available, national tourism reporting. The shortlist deliberately does **not** claim that any government, destination authority, community, landowner, conservation agency or tourism operator has agreed to host an edition.

Evidence of a World Heritage property establishes documented heritage significance. It does not establish current visitor access, safety, transport capacity, accommodation capacity, community consent, conservation carrying capacity, event readiness or host interest.

## Proposed destination candidates

| Region | Country | Destination concept | Evidence anchor | Current governance state |
|---|---|---|---|---|
| North Africa | Morocco | Marrakesh and the Atlas Gateway | UNESCO-listed Medina of Marrakesh | Under review; no host interest or local consent recorded |
| North Africa | Egypt | The Nile Valley and Ancient Thebes | UNESCO-listed Ancient Thebes with its Necropolis | Under review; no host interest or local consent recorded |
| West Africa | Ghana | Cape Coast, Elmina and Kakum | UNESCO-listed Forts and Castles; Ghana Tourism Authority 2025 site-visitation report | Under review; no host interest or local consent recorded |
| West Africa | Senegal | Dakar, Gorée Island and the Saloum Delta | UNESCO-listed Island of Gorée and Saloum Delta | Under review; no host interest or local consent recorded |
| Central Africa | Gabon | Ivindo National Park and the Ogooué Forests | UNESCO-listed Ivindo National Park | Under review; no host interest or local consent recorded |
| Central Africa | Cameroon | Dja Faunal Reserve and the Congo Basin | UNESCO-listed Dja Faunal Reserve | Under review; no host interest or local consent recorded |
| East Africa | Ethiopia | Lalibela and the Northern Highlands | UNESCO-listed Rock-Hewn Churches of Lalibela | Under review; no host interest or local consent recorded |
| East Africa | Uganda | Bwindi Impenetrable Forest and the Albertine Rift | UNESCO-listed Bwindi Impenetrable National Park | Under review; no host interest or local consent recorded |
| Southern Africa | Namibia | The Namib Sand Sea and Sossusvlei | UNESCO-listed Namib Sand Sea | Under review; no host interest or local consent recorded |
| Southern Africa | Botswana | The Okavango Delta | UNESCO-listed Okavango Delta | Under review; no host interest or local consent recorded |

## Source register

- Morocco — UNESCO, Medina of Marrakesh: https://whc.unesco.org/en/list/331/
- Egypt — UNESCO World Heritage Convention, Egypt country page: https://whc.unesco.org/en/statesparties/eg
- Ghana — UNESCO World Heritage Convention, Ghana country page: https://whc.unesco.org/en/statesparties/gh
- Ghana — Ghana Tourism Authority, Ghana Tourism Report 2025: https://ghana.travel/wp-content/uploads/2026/06/GHANA-TOURISM-REPORT-2025.-RME-EDITED.pdf
- Senegal — UNESCO World Heritage Convention, Senegal country page: https://whc.unesco.org/en/statesparties/sn
- Gabon — UNESCO World Heritage Convention, Gabon country page: https://whc.unesco.org/en/statesparties/ga
- Cameroon — UNESCO World Heritage Convention, Cameroon country page: https://whc.unesco.org/en/statesparties/cm
- Ethiopia — UNESCO World Heritage Convention, Ethiopia country page: https://whc.unesco.org/en/statesparties/et
- Uganda — UNESCO World Heritage Convention, Uganda country page: https://whc.unesco.org/en/statesparties/ug
- Namibia — UNESCO, Namib Sand Sea: https://whc.unesco.org/en/list/1430/
- Botswana — UNESCO, Okavango Delta: https://whc.unesco.org/en/list/1432/

## Required review before public publication

1. Verify each candidate's current visitor access, safety context, transport links, accommodation and visitor capacity using current official sources.
2. Consult relevant national and local tourism authorities, local government, community representatives, cultural custodians, conservation agencies and protected-area managers.
3. Record host interest separately from public preference. No interest must remain labelled unknown until directly established.
4. Assess conservation carrying capacity, community benefit, cultural integrity, accessibility, seasonality, and practical delivery costs.
5. Verify factual claims, source freshness, image ownership/licensing and attribution.
6. Obtain editorial approval for each candidate and record the reviewer and review date.
7. Publish candidates only after the evidence and image-rights checks pass. Opening the ballot remains a separate steward action.

## Public-vote governance

The public vote is advisory. It measures the preference of participating verified accounts; it does not select a host automatically, constitute a national invitation, create a host agreement, guarantee an edition, or grant entry to protected areas. A winning destination proceeds to a transparent feasibility and consultation process.

The database distinguishes candidate editorial status, host-interest status, local-consent status, operational-readiness status, public visibility and campaign voting status. These must never be collapsed into a single “approved” flag.

## Database implementation

- `africa_regions`: controlled five-region reference list.
- `destination_vote_options`: candidate records, region, narrative, themes, evidence summary, review status, host-interest status, consent status, readiness status and verification dates.
- `destination_vote_evidence`: one-to-many evidence sources per candidate, including publisher, title, URL, evidence note, source type and verification timestamp.
- `destination_votes`: private voter records, unchanged and protected by the existing one-vote-per-account and RLS controls.
- Campaign-level regional balance controls: `require_all_regions` and `minimum_candidates_per_region`. The database blocks opening the campaign unless every configured region meets the active, public candidate minimum, and prevents candidate visibility/region changes from breaking the balance while voting is open.

The ten candidates are seeded into the database as `under_review`, active but **not public**. The public site must fetch candidate details and references from Supabase; it must not contain a hardcoded destination list.
