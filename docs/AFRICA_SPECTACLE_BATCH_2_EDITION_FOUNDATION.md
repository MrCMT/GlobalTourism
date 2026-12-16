# AFRICA SPECTACLE — Batch 2: Edition Foundation

**Repository:** `MrCMT/GlobalTourism`  
**Branch:** `feat/kenya-spectacle-bookings-payments`  
**Supabase project:** `sxjtwgwcxusxebweapod`  
**Status:** Database foundation and global-calendar integration implemented; automated checks pending; no merge or deployment.

## 1. Purpose

Establish a single canonical relationship between permanent country identity, recurring host cycles, time-bound editions, edition programmes and edition venues.

The intended relationship is:

`countries → africa_spectacle_host_cycles → editions → programme_activities / event_venues`

A country is permanent. A host cycle is a country’s place in the recurring AFRICA SPECTACLE calendar. An edition is the dated, deliverable event expression for that host cycle. Programme activities and venues belong to a specific edition.

## 2. Live schema audit — before changes

The live project already contained the principal entities:

- `public.countries`: canonical country register (59 total; 54 African and five international reference countries).
- `public.africa_spectacle_host_cycles`: recurring host-cycle register.
- `public.editions`: time-bound edition records.
- `public.programme_activities`: programme activities, already linked to `editions.id`.
- `public.event_venues`: candidate/event venues, already linked to `editions.id`.
- `public.campaigns`: existing campaign records, already linked to editions through `campaign_id`.

The missing relationship was the direct host-cycle-to-edition foreign key. No new duplicate edition, programme or venue tables were created.

## 3. Changes implemented

### 3.1 Host-cycle to edition relationship

Migration: `20261216191945_link_host_cycles_to_editions.sql`

- Added nullable `editions.host_cycle_id`.
- Added a foreign key to `africa_spectacle_host_cycles(id)` with `ON DELETE RESTRICT`.
- Added a unique partial index so one host cycle can be attached to at most one edition, while legacy/unlinked editions remain valid.
- Backfilled only the Kenya 2027 national edition where country, year, edition number and dates match the inaugural Kenya host-cycle record exactly.
- Did not alter the South Africa or Ghana proposed host records.

### 3.2 Public read boundary

Migration: `20261216192023_expose_public_host_cycle_editions.sql`

The edition read policy now allows public readers to resolve an edition only when its linked host-cycle record is public. Existing public visibility for editions in `open`, `live` or `completed` status remains. Steward and edition-manager access remains. Migration `20261216192120_grant_public_select_editions.sql` adds the explicit `SELECT` table privilege for `anon` and `authenticated`; RLS remains the row-level boundary.

This allows the public global calendar to resolve the Kenya edition while preserving the existing separation between public host-cycle proposals and private/unpublished edition records.

### 3.3 Global calendar integration

Updated `src/pages/GlobalCalendarPage.tsx`:

- Fetches the canonical country code with each public host-cycle record.
- Embeds the related edition through `editions_host_cycle_id_fkey`.
- Uses edition dates where an edition is linked, falling back to host-cycle dates otherwise.
- Adds the Kenya 2027 edition link only when the Kenya host-cycle record has its linked edition.
- Leaves proposed South Africa and Ghana records as proposals; no edition or confirmation is inferred for them.

### 3.4 Regression coverage

Updated `tests/route-contracts.test.mjs` to cover the host-cycle foreign key, unique index, Kenya-only backfill conditions, public-read policy and global-calendar relation.

## 4. Live verification

- Kenya 2027 edition remains `planned`.
- Kenya host-cycle remains `inaugural` and public.
- Kenya edition dates remain 23–25 July 2027.
- Kenya edition is linked to the Kenya 2027 host-cycle by `host_cycle_id`.
- Existing programme and venue records remain attached to the Kenya edition through their existing `edition_id` foreign keys.
- Existing programme activities: 18; all remain draft.
- Existing candidate venues: 8; all remain draft.
- No proposed future host record was promoted or converted into a confirmed edition.
- No programme activity or venue was published or approved by this batch.

## 5. Governance and publication boundaries

- Country identity is sourced from `countries.code`, through the host-cycle country reference.
- Host-cycle status and edition status remain separate. A public host-cycle record does not automatically publish programme activities, approve a venue, open registration or confirm operational readiness.
- Programme activities remain public only when their publication status is `published`.
- Event venues retain their approval workflow; all current candidate venues remain `draft`.
- Existing campaign linkage remains intact; this batch does not rename or repurpose campaign records.
- No payment, registration, media, voting, host-bidding or operational domain was modified.

## 6. Remaining acceptance checks

1. Confirm the public Data API can read the linked Kenya edition under the revised RLS policy and explicit table grant.
2. Verify the embedded relation renders on the Global Calendar in desktop and mobile browsers.
3. Confirm the proposed South Africa and Ghana host cards remain proposal-only.
4. Verify programme and venue filtering is edition-specific across all relevant public pages before any future edition data is published.
5. Run route-contract tests, TypeScript, ESLint and production build.
6. Perform manual browser/device QA.
7. Keep PR #9 open and unmerged; do not deploy without explicit approval.

## 7. Explicitly out of scope

- Creating duplicate `programmes` or `venues` tables.
- Publishing any programme activities or approving venues.
- Creating editions for proposed future host countries.
- Changing the Kenya edition's status, official name or campaign record.
- Implementing the full programme scheduling/track/session hierarchy.
- Merge, production deployment or live visitor-journey sign-off.
