# AFRICA SPECTACLE — Batch 1: Canonical Country Foundation

**Status:** Migration applied and verified in the live Supabase project; front-end integration staged on `feat/kenya-spectacle-bookings-payments`; CI and browser acceptance checks remain outstanding.
**Supabase project:** `sxjtwgwcxusxebweapod`
**Repository:** `MrCMT/GlobalTourism`

## 1. Purpose

Establish one authoritative country identity register for AFRICA SPECTACLE. The register is global rather than Africa-only because existing visitor, registration and organisation records use international country codes. The public country catalogue filters the register to African countries.

## 2. Verified live baseline

- Existing `public.africa_regions` contains five records with codes `north`, `west`, `central`, `east`, `southern`.
- Existing region display names are North Africa, West Africa, Central Africa, East Africa and Southern Africa. The front end retains the approved editorial labels Northern, Western, Central, Eastern and Southern Africa.
- The existing static African country index contains 54 unique ISO alpha-2 codes.
- The current country_code values observed across 14 public tables are: `BW, CM, DE, EG, ET, FR, GA, GB, GH, KE, MA, NA, QA, SN, TZ, UG, US, ZA`. All are valid two-letter codes.
- Five non-African codes currently in use are Germany (DE), France (FR), United Kingdom (GB), Qatar (QA) and United States (US).
- No canonical `public.countries` table exists in the live database.
- Existing country_code columns do not yet have foreign keys to a canonical country register.

## 3. Target data model

### `public.countries`

One row per country identity.

| Column | Meaning |
|---|---|
| `code` | ISO alpha-2 primary key |
| `name` | Display name |
| `slug` | Unique canonical URL slug |
| `region_code` | Nullable FK to `africa_regions.code`; required for African countries |
| `is_african` | Whether the country belongs in the 54-country Africa catalogue |
| `is_active` | Whether the identity is available for public selection |
| `display_order` | Stable index order |
| `created_at`, `updated_at` | Audit timestamps |

The seed contains 54 African countries plus the five non-African countries already present in production records. The public `/countries` page filters `is_african = true`; visitor and organisation selectors can use the full active register.

### `public.country_profiles`

One permanent profile-management record per African country. The migration creates 54 draft records. Draft profiles are not visible to anonymous/public readers.

The profile carries title, tagline, introduction, hero image and alt text, publication state, verification timestamp and publication timestamp.

### `public.country_profile_sections`

Ordered, country-owned sections with a stable section key, title, summary, structured JSON content, publication state and verification/publication timestamps. No country section is auto-published by this migration.

## 4. Referential integrity

The migration adds and validates foreign keys from the following existing country-code fields to `public.countries(code)`:

1. `africa_spectacle_host_cycles.country_code`
2. `country_story_collections.country_code`
3. `destination_vote_options.country_code`
4. `ecosystem_regions.country_code`
5. `global_campaign_activations.country_code`
6. `host_country_bid_authorizations.country_code`
7. `host_country_bids.country_code`
8. `migration_experience_guides.country_code`
9. `migration_habitat_nodes.country_code`
10. `organisations.country_code`
11. `profiles.country_code`
12. `public_intake_applications.country_code`
13. `registration_participants.country_code`
14. `registrations.country_code`

The constraints use `NOT VALID` during creation and are then explicitly validated. Existing country_code values are not rewritten. Existing text country names are retained for historical snapshots and user-facing records; the canonical code becomes the referential identity.

## 5. Security and API exposure

- RLS is enabled on all three new tables.
- Active country identities are publicly readable.
- Country profiles and sections are publicly readable only when their publication status is `published` and their country is active.
- Browser roles receive explicit `SELECT` grants only.
- No browser write policies are created. Draft editing and publication remain a future authorised administration workflow.
- `service_role` receives explicit table privileges for trusted server-side workflows.
- The migration does not add public write endpoints, SECURITY DEFINER functions, triggers or storage buckets.

The explicit grants are intentional: Supabase's 2026 Data API exposure change means newly created public tables must not be assumed to be exposed automatically. RLS and SQL grants are separate controls.

## 6. Front-end integration staged

- `src/services/countries/countries.service.ts`: canonical country and profile queries.
- `src/hooks/useAfricanCountries.ts`: React Query hooks for the index, profile and published sections.
- `src/pages/CountriesPage.tsx`: reads country identities from the database, groups by existing region records, and joins public story/host-cycle data by country code.
- `src/pages/CountryProfilePage.tsx`: resolves country routes by canonical database slug and loads published country profiles and sections. Existing country-story content remains a fallback. Kenya's existing editorial section cards remain visible until approved database sections are published.
- `src/components/common/EventHero.tsx`: homepage country selector now uses canonical country slugs and records from the database.

The existing `src/data/african-countries.ts` file is no longer used by these public page components. It remains temporarily as a seed/reference manifest and for existing route-contract tests; it should be retired only after all remaining imports and tests are migrated.

## 7. Migration and release controls

- Migration files:
- `supabase/migrations/20261216184150_create_canonical_country_foundation.sql`
- `supabase/migrations/20261216184307_index_canonical_country_foreign_keys.sql`
- Live migration `20261216184150_create_canonical_country_foundation` was applied successfully.
- Verified live counts: 59 countries (54 African and 5 international), 54 draft country profiles, zero published profiles and zero profile sections.
- All 14 country-code foreign keys were created and validated; orphan checks returned zero for all 14 tables.
- RLS is enabled on all three new tables. Public-read policies exist for active countries and published profile content; no browser write policies were added.
- Supabase performance review identified 11 missing supporting indexes for the new country foreign keys; a second migration created those 11 indexes.
- Existing application rows were preserved; no existing country-code values were rewritten or deleted.
- No merge or deployment has been performed.

The migration was applied through the Supabase migration action, which recorded version `20261216184150`; the repository source file has been aligned to that exact version to keep source and live migration history consistent. The project has a known historical migration-source drift, so do not replay or repair older migrations as part of this batch.

## 8. Required preflight and acceptance checks

1. Verify the parsed seed contains exactly 54 unique African ISO alpha-2 codes.
2. Verify the five external codes cover every non-African country code currently stored in the 14 referenced tables.
3. Run orphan checks for all 14 country_code columns.
4. Confirm the five `africa_regions` codes and all country region mappings.
5. Apply migration to an isolated development database and confirm all 14 FK validations pass.
6. Confirm 59 country records, 54 draft country profile records and zero published profile sections.
7. Confirm RLS is enabled on all three new tables and no browser write policies exist.
8. Confirm anonymous reads return active countries, only published profiles and only published sections.
9. Confirm homepage selector, `/countries` and `/countries/:countrySlug` load from the database.
10. Confirm Kenya still renders its existing permanent country narrative and links to the separate Kenya Experience edition.
11. Confirm non-African countries remain valid in visitor, organisation and registration records.
12. Run route contracts, TypeScript, ESLint and production build.
13. Test the country index and profile routes in desktop and mobile browsers before merge/deployment.

## 9. Out of scope for Batch 1

- Populating or publishing full national country stories.
- Building editorial story and MOTHERLAND schemas.
- Media archive taxonomy or rights-management changes.
- Edition and programme schema changes.
- Partner, tourism, payment or registration workflow changes.
- Public or administrative country-profile editing screens.
- Production migration application, merge or deployment.

These remain in their respective later batches.
