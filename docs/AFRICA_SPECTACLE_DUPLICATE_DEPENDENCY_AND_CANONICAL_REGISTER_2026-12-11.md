# AFRICA SPECTACLE — Duplicate, Dependency & Canonical Register
**Audit date:** 11 December 2026 | **Repository:** `MrCMT/GlobalTourism` | **Branch:** `feat/kenya-spectacle-bookings-payments` | **Audited head:** `e8549943a2cd481ca3ede2bc6dd8f91707af04de` | **Supabase:** `sxjtwgwcxusxebweapod`

**Status:** Initial dependency register and consolidation plan. No application files, database objects or records were deleted or merged in this audit.

## 1. Executive inventory

- Repository: **169 tracked files**, **55 TypeScript/TSX source files**, **29 page files**, **11 component files**, **54 active SQL migration files**, **10 archived legacy migrations**.
- Live database: **151 tables** (**149 public, 2 private**), **151/151 RLS enabled**, **0 RLS disabled**, **7 public views**, **87 applied migration records**.
- Migration comparison: **40 active files match live history**, **45 live versions have no matching SQL file**, **13 active files are not recorded as applied**.
- No byte-identical duplicate TS/TSX blobs found.
- The project has no `test` script or test-runner dependency. Existing CI covers typecheck, lint and build, not unit/integration/browser regression.

## 2. Canonical application-file register

### Platform shell — keep as canonical
| Responsibility | Canonical file |
|---|---|
| Route registry | `src/AppRoutes.tsx` |
| App entry | `src/main.tsx` |
| Shared shell | `src/components/layout/Layout.tsx` |
| Primary navigation | `src/components/navigation/Navigation.tsx` |
| Footer | `src/components/layout/Footer.tsx` |
| Top event strip | `src/components/common/TopAnnouncementStrip.tsx` |
| Hero | `src/components/common/EventHero.tsx` |
| Shared page header | `src/components/common/PageHeader.tsx` |
| Loading/error/empty states | `src/components/common/States.tsx` |
| Error boundary | `src/components/common/ErrorBoundary.tsx` |
| Auth guard | `src/components/common/RequireAuth.tsx` |
| Supabase client | `src/services/supabase/client.ts` |
| Organisation profile reader | `src/hooks/useOrganisationProfile.ts` |
| Shared homepage/story metadata | `src/data/visual-stories.ts` | One canonical source for repeated story records |
| Kenya edition day themes | `src/data/kenya-experience.ts` | One proposed date/chapter framework for experience and calendar |
| Route contract regression tests | `tests/route-contracts.test.mjs` | Node built-in regression checks wired into CI |

### Route-to-page authority
| Route | Canonical implementation |
|---|---|
| `/` | `src/pages/HomePage.tsx` |
| `/africa-spectacle` | `src/pages/AfricaSpectaclePage.tsx` |
| `/founding-story` | `src/pages/FoundingManifestoPage.tsx` |
| `/experience` | `GreatExperiencePage` in `src/pages/ExperiencePages.tsx` |
| `/calendar` | `src/pages/EventCalendarPage.tsx` |
| `/discover` | `DiscoverKenyaPage` in `ExperiencePages.tsx` |
| `/migration` | `src/pages/ExplorePage.tsx` |
| `/explore` | Compatibility redirect to `/migration` in `AppRoutes.tsx` |
| `/intelligence` and subroutes | `src/pages/intelligence/*Page.tsx` |
| `/observations`, `/participate/observe`, `/participate/my-observations` | `src/pages/observations/*Page.tsx` |
| `/culture` | `CultureFoodPage` in `ExperiencePages.tsx` |
| `/business` | `BusinessOpportunitiesPage` in `ExperiencePages.tsx` |
| `/attend` | `AttendPage` in `ExperiencePages.tsx` |
| `/book` | `src/pages/EventBookingPage.tsx` |
| `/travel` | `TravelStayPage` in `ExperiencePages.tsx` |
| `/media` | `MediaUpdatesPage` in `ExperiencePages.tsx` |
| `/partners` | `PartnersPage` in `ExperiencePages.tsx` |
| `/participate` | `src/pages/ParticipationPage.tsx` |
| `/visual-stories` | `src/pages/VisualStoriesPage.tsx` |
| `/motherland` | `src/pages/MotherlandPage.tsx` |
| `/vote/next-africa-destination` | `src/pages/DestinationVotePage.tsx` |
| `/host/bid` | `src/pages/HostCountryBidPage.tsx` |
| `/contact` | `src/pages/ContactPage.tsx` |
| `/privacy`, `/terms`, `/responsible-tourism` | `src/pages/PolicyPages.tsx` |
| Admin routes | `src/pages/Admin*Page.tsx` |
| Auth routes | `src/pages/auth/AuthPage.tsx` |
| Unknown route | `src/pages/NotFoundPage.tsx` |

### Confirmed cleanup candidates
| Candidate | Evidence | Planned treatment |
|---|---|---|
| `src/pages/PlaceholderPage.tsx` | Not imported by AppRoutes and not registered as a route | Confirm full import graph, then retire |
| `src/components/common/SiteWelcome.tsx` | Not mounted by Layout or HomePage; reads `media_items` | Confirm no indirect consumer, then retire or redesign |
| `src/components/common/FireworksReveal.tsx` | Imported by SiteWelcome; no other known consumer in inspected source | Retire with SiteWelcome only if graph confirms |
| HomePage + VisualStoriesPage | Repeated image/story metadata for migration crossing, elephant, sunrise, Diani coast and Victoria Falls | One shared story dataset; preserve page-specific presentation |
| ExplorePage + CyclePage | Both render `MIGRATION_PHASES` from `src/data/ecosystem.ts` | CyclePage becomes detailed canonical annual-cycle reference; ExplorePage links to it |
| Navigation.tsx | Contact and Founding Story destinations repeat under top-level groups | Remove duplicate menu entries, not routes |
| ExperiencePages.tsx | Eight distinct route components share one module | Optional route-aligned split later; not itself a duplicate |

No source files are byte-identical. Do not delete/split modules solely to reduce file count.

## 3. Canonical database register

The following domain ownership is the intended canonical model. Similar columns do not make distinct workflows duplicates.

- **Identity and governance:** `profiles`, `user_roles`, `organisations`, `organisation_memberships`, `governance_bodies`, `governance_members`, `audit_logs`, `consent_records`, `system_settings`, `institutional_partnerships`, `institutional_documents`. Keep. `organisations` is the legal/identity entity; `tourism_businesses` is a linked directory record.
- **Campaigns and editions:** `campaigns`, `editions`, `africa_spectacle_host_cycles`, `campaign_milestones`, `marketing_campaigns`, `audience_segments`, `marketing_channels`, `campaign_attributions`, `global_campaign_activations`. Keep. `campaigns` is the parent; `marketing_campaigns` references campaigns and editions and represents marketing execution.
- **Host and destination vote governance:** `host_country_bids`, `host_country_bid_authorizations`, `host_country_bid_documents`, `host_country_bid_decisions`, `destination_vote_campaigns`, `destination_vote_options`, `destination_vote_evidence`, `destination_votes`, `africa_regions`. Keep as linked but distinct governed workflows.
- **Geography and destinations:** `counties`, `ecosystem_regions`, `destination_catalogue`, `destination_visitation_metrics`, `destination_business_links`, `county_participation`. Keep.
- **Tourism and mobility:** `tourism_businesses`, `tourism_licence_verifications`, `tourism_accreditation_evidence`, `accommodation_listings`, `transport_listings`, `tour_operators`, `tourism_experiences`, `business_services`, `transport_routes`, `transport_stops`, `transport_schedules`. Keep as separate linked provider/service domains.
- **Registration, commerce and access:** `visitor_categories`, `registration_types`, `registrations`, `registration_participants`, `registration_status_history`, `registration_documents`, `event_booking_requests`, `passes`, `pass_status_history`, `checkins`, `access_points`, `products`, `product_variants`, `orders`, `order_items`, `discounts`, `discount_redemptions`, `payment_transactions`, `payment_webhook_events`, `refunds`, `financial_ledger_entries`, `financial_reconciliations`. Keep lifecycle boundaries: event_booking_requests is enquiry/intake; registrations is formal attendee registration and is referenced by passes and payments. Do not merge.
- **Event delivery and operations:** `event_venues`, `venue_zones`, `venue_capacity_allocations`, `programme_activities`, `performers`, `performer_bookings`, `cultural_exhibitors`, `exhibitor_participation`, `sponsor_opportunities`, `sponsorships`, `sponsorship_deliverables`, `partner_activities`, `supplier_applications`, `supplier_contracts`, `volunteer_applications`, `volunteer_shifts`, `volunteer_assignments`, `volunteer_attendance`, `operational_teams`, `team_members`, `operational_tasks`, `safety_risk_register`, `risk_mitigation_actions`, `emergency_response_plans`, `evacuation_routes`, `incidents`, `incident_updates`, `support_tickets`, `support_messages`, `notification_preferences`, `notification_logs`, `communication_logs`. Keep; zero rows do not establish redundancy.
- **Media and editorial:** `media_organisations`, `media_assets`, `press_releases`, `announcements`, `country_story_collections`, `country_story_episodes`, `founding_story_regions`, `founding_story_pillars`. Keep distinct editorial semantics. `media_assets` is the rights/publication-managed media workflow. `media_items` contains 2 unpublished records (the official emblem and inaugural welcome film), has no foreign keys/triggers/routine/view dependencies, and is a candidate for migration after URL/rights metadata mapping. Announcements and formal press releases remain separate. Founding regions and pillars are distinct content classes.
- **Migration intelligence:** `migration_seasons`, `migration_corridors`, `migration_cycle_phases`, `migration_species`, `migration_habitat_nodes`, `migration_threat_evidence`, `migration_population_estimates`, `migration_observation_records`, `migration_evidence_items`, `migration_intelligence_bulletins`, `migration_learning_modules`, `migration_experience_guides`, `wildlife_updates`, `conservation_information`, `conservation_topics`. Keep.
- **Data governance and impact:** `external_data_sources`, `data_import_jobs`, `data_quality_checks`, `data_quality_results`, `data_gap_register`, `economic_impact_records`, `employment_records`, `surveys`, `survey_questions`, `survey_answers`, `survey_responses`, `survey_feedback`, `public_intake_applications`, `public_intake_rate_limits`. Keep.
- **Private-only:** `private.destination_vote_tallies`, `private.payment_webhook_events`. Keep private; never move to public.

### Special database overlap decisions
| Candidate pair | Evidence | Canonical decision |
|---|---|---|
| `wildlife_observations` / `migration_observation_records` | Both model wildlife sightings; former 0 rows and no inspected frontend/service or routine consumer; latter is used by submit/review Edge Functions, frontend observation service and private public-feed RPC. Both have separate RLS policies; former has no foreign keys, triggers, routine or view dependencies in the live dependency scan. | Active workflow canonical = `migration_observation_records`. Mark `wildlife_observations` legacy candidate only after full trigger/grant/history check; no drop now. |
| `media_items` / `media_assets` | 2 vs 0 rows; different column models; SiteWelcome reads media_items but is not mounted; ExperiencePages uses media_assets. | `media_assets` canonical rights/publication asset workflow. Migrate/reconcile media_items records only after rights/URL/storage review. |
| `founding_story_pillars` / `founding_story_regions` | Both have similar editorial columns and 5 records each, but separate taxonomies and publication policies; FoundingManifestoPage reads both separately. | Keep separate; no demonstrated duplicate records or workflow. |
| `announcements` / `press_releases` | Different fields and publication workflows; both RLS-managed; press releases include approval identity and release date. | Keep separate. |
| `campaigns` / `marketing_campaigns` | FK from marketing_campaigns to campaigns and editions. | Parent/child; keep separate. |
| `organisations` / `tourism_businesses` | Tourism-business rows reference organisation identity. | Entity plus business-directory subtype; keep separate. |
| `event_booking_requests` / `registrations` | Booking request is separate intake; registration has 10 rows and is referenced by passes/payment transactions. | Preserve interest → reviewed/accepted → formal registration lifecycle. |

### Full live table inventory
**public (149):** access_points, accommodation_listings, africa_regions, africa_spectacle_host_cycles, announcements, audience_segments, audit_logs, business_services, campaign_attributions, campaign_milestones, campaigns, checkins, communication_logs, consent_records, conservation_information, conservation_topics, counties, country_story_collections, country_story_episodes, county_participation, cultural_exhibitors, data_gap_register, data_import_jobs, data_quality_checks, data_quality_results, destination_business_links, destination_catalogue, destination_visitation_metrics, destination_vote_campaigns, destination_vote_evidence, destination_vote_options, destination_votes, discount_redemptions, discounts, economic_impact_records, ecosystem_regions, editions, education_resources, emergency_response_plans, employment_records, evacuation_routes, event_booking_requests, event_venues, exhibitor_participation, external_data_sources, financial_ledger_entries, financial_reconciliations, founding_story_pillars, founding_story_regions, global_campaign_activations, governance_bodies, governance_members, host_country_bid_authorizations, host_country_bid_decisions, host_country_bid_documents, host_country_bids, incident_updates, incidents, institutional_documents, institutional_partnerships, marketing_campaigns, marketing_channels, media_accreditations, media_assets, media_items, media_organisations, migration_corridors, migration_cycle_phases, migration_evidence_items, migration_experience_guides, migration_habitat_nodes, migration_intelligence_bulletins, migration_learning_modules, migration_observation_records, migration_population_estimates, migration_seasons, migration_species, migration_threat_evidence, notification_logs, notification_preferences, operational_tasks, operational_teams, order_items, orders, organisation_memberships, organisations, partner_activities, pass_status_history, passes, payment_transactions, performer_bookings, performers, press_releases, product_variants, products, profiles, programme_activities, public_intake_applications, public_intake_rate_limits, refunds, registration_documents, registration_participants, registration_status_history, registration_types, registrations, risk_mitigation_actions, safety_risk_register, school_applications, school_participants, schools, sponsor_opportunities, sponsorship_deliverables, sponsorships, supplier_applications, supplier_contracts, support_messages, support_tickets, survey_answers, survey_feedback, survey_questions, survey_responses, surveys, system_settings, team_members, tour_booking_participants, tour_bookings, tour_operators, tour_package_departures, tour_package_itinerary_items, tour_packages, tourism_accreditation_evidence, tourism_businesses, tourism_experiences, tourism_licence_verifications, transport_bookings, transport_listings, transport_routes, transport_schedules, transport_stops, user_roles, venue_capacity_allocations, venue_zones, visitor_categories, volunteer_applications, volunteer_assignments, volunteer_attendance, volunteer_shifts, wildlife_observations, wildlife_updates.

**private (2):** destination_vote_tallies, payment_webhook_events.

**Public views (7):** `vw_economic_impact_summary`, `vw_edition_registration_summary`, `destination_vote_counts_public`, `migration_public_observation_feed`, `migration_platform_public_overview`, `vw_payment_summary`, `vw_registration_by_county`.

## 4. Edge Functions and service ownership

Five live Edge Functions:
- `submit-migration-observation` (JWT required) — submit migration observation.
- `review-migration-observation` (JWT required) — reviewer workflow.
- `migration-intelligence-feed` — public migration feed.
- `public-interest-intake` — public interest intake.
- `event-booking-intake` — event booking request intake, not paid ticketing.

Frontend ownership:
- `src/services/observations/observations.ts` + `src/hooks/useObservations.ts` → `migration_observation_records` and `get_migration_public_observation_feed`.
- `src/services/intelligence/intelligence.ts` + `src/hooks/useIntelligence.ts` → migration species, habitat/threat evidence and bulletins.
- `src/hooks/useOrganisationProfile.ts` → `organisations`.
- `src/pages/EventBookingPage.tsx` → `event-booking-intake`.
- `src/pages/ExperiencePages.tsx` → programme, cultural exhibitors, organisations, visitor categories, accommodation, transport, announcements and media assets.
- `src/pages/FoundingManifestoPage.tsx` → founding regions, pillars and host cycles.

## 5. Migration history — corrected name-aware comparison (11 December 2026)

The earlier register compared migration files and live history by timestamp only. That produced a false “13 unapplied files” result: all 13 repository migrations have corresponding live history entries with the same migration name but a different timestamp. This is name alignment, not proof that the SQL bytes are identical; live schema checks were used for the key host-bid and destination-vote changes.

- Live applied migration records: **87**.
- Active repository SQL migration files: **55**.
- Exact timestamp/version matches: **42**.
- Active migration names present in live history: **55/55**.
- Name matches with timestamp differences: **13**.
- Live migration names with no active SQL source: **33**.
- Archived legacy SQL files: **10**.
- New default-privilege migration: `20261211182233_revoke_postgres_owned_public_default_browser_privileges`, applied and source-controlled.

### Thirteen timestamp-only mismatches

| Live version | Repository source version | Migration name |
|---|---|---|
| 20261211081511 | 20261211090000 | founding_declaration_content |
| 20261211112154 | 20261211112000 | harden_host_bid_authorization_and_atomic_decisions |
| 20261211112348 | 20261211112100 | link_public_vote_candidates_to_accepted_national_bids |
| 20261211112433 | 20261211112200 | reuse_matching_destination_vote_campaign_for_host_bids |
| 20261211112509 | 20261211112500 | run_accepted_bid_publication_after_bid_insert |
| 20261211112603 | 20261211112400 | secure_private_national_bid_document_storage |
| 20261211112734 | 20261211112700 | use_invoker_rights_for_host_bid_decision_rpc |
| 20261211112914 | 20261211112800 | prevent_bidder_self_acceptance_and_reviewer_field_spoofing |
| 20261211112953 | 20261211112900 | enforce_distinct_host_nations_per_edition_year |
| 20261211114418 | 20261211113000 | protect_destination_vote_tallies_until_authorised |
| 20261211114609 | 20261211113100 | move_public_vote_tally_gate_to_private_rls |
| 20261211114653 | 20261211113200 | index_host_bid_and_vote_foreign_keys |
| 20261211114715 | 20261211113300 | consolidate_host_bid_rls_policies |

Live schema verification confirmed the founding-story tables, host-bid authorization and applicant policies, accepted-bid publication function/trigger, bid-to-ballot link and indexes, invoker-rights decision RPC, private vote-tally table and RLS policy, public tally view, host-cycle uniqueness index, host-bid document storage policies, and supporting foreign-key indexes. These checks establish presence of the relevant schema features; they do not prove byte-for-byte equality with the source migrations.

### Live versions with no active source SQL

- 20261201164358 — gkme_001_institutional_foundation
- 20261201164429 — gkme_002_participation_education
- 20261201164502 — gkme_003_commerce_finance
- 20261201164536 — gkme_004_access_operations_support
- 20261201164630 — gkme_005_ecosystem_partners_content
- 20261201164711 — gkme_006_impact_reporting_storage
- 20261201164826 — gkme_007_access_control_hardening
- 20261201164849 — gkme_008_campaign_edition_admin
- 20261201164914 — gkme_009_security_and_fk_indexes
- 20261201195645 — gkme_010_complete_operational_domain_modules
- 20261201195706 — gkme_011_complete_foreign_key_index_coverage
- 20261201195759 — gkme_012_split_steward_policies_by_command
- 20261201195836 — gkme_013_finish_fk_indexes_and_secure_views
- 20261201195904 — gkme_014_consolidate_governance_and_owner_policies
- 20261201195936 — gkme_015_consolidate_owner_and_steward_policies
- 20261201200011 — gkme_016_transactional_booking_capacity_controls
- 20261201200054 — gkme_017_maintain_updated_timestamps
- 20261201200812 — gkme_018_advisor_fk_index_fixes
- 20261201201108 — gkme_destination_intelligence_catalogue
- 20261201201159 — gkme_destination_visitation_metrics
- 20261201201233 — gkme_destination_catalogue_rls_policy_optimization
- 20261201201256 — gkme_tourism_licence_verification_workflow
- 20261202031555 — gkme_tourism_accreditation_evidence_and_destination_links
- 20261202031654 — gkme_tourism_directory_policy_and_fk_index_fixes
- 20261202032246 — gkme_migration_ecology_intelligence_core
- 20261202032343 — gkme_migration_observation_submission_rls
- 20261202032421 — gkme_migration_intelligence_rls_performance_hardening
- 20261202032501 — gkme_migration_intelligence_least_privilege_grants
- 20261202032700 — gkme_data_gap_register_and_governance
- 20261202033206 — gkme_migration_intelligence_global_experience_platform
- 20261205175156 — explicit_deny_policies_for_internal_tables
- 20261205175805 — add_missing_foreign_key_indexes

GitHub path-history checks for representative original migration paths returned no commits. The ten archived legacy SQL files are separate later legacy migrations and do not reconstruct these 33 sources. Do not fabricate their SQL from migration names.

### Reconciliation restrictions

- Do not run `supabase db push`, replay the active folder against an empty database, or run remote migration repair.
- Do not mark versions applied merely to make version lists match.
- Do not apply source files based on timestamp-only differences; their live name counterparts already exist.
- Recover the 33 original SQL sources from trusted backups if available, or build and validate a schema-only baseline in a dedicated recovery branch.
- Compare the full live schema (tables, columns, constraints, indexes, views, routines, triggers, policies, grants, storage policies and extensions) with the baseline before any remote history change.
- Take a verified backup and obtain explicit approval before remote migration-history reconciliation.

## 6. Controlled consolidation batches

### Batch 0 — audit documentation
- Commit this register and correct stale migration-drift/recovery documentation.
- No application behavior or database schema changes.
- Acceptance: counts match repository tree and live metadata; typecheck/lint/build; DB integrity snapshot.

### Batch 1 — safe frontend duplicate cleanup
- Retire only files confirmed unused by the complete import graph.
- Make CyclePage the canonical annual-cycle detail; ExplorePage retains the map and links to cycle detail.
- Move shared story metadata into one data module used by HomePage and VisualStoriesPage.
- Remove duplicate navigation entries while preserving every route.
- Acceptance: typecheck, lint, build, route/import scan, regression checks, desktop/mobile visual QA.

### Batch 2 — legacy data-model deprecation (no destructive drops)
- Preserve `wildlife_observations` and `media_items` while checking grants, triggers, views, storage, routines and historic dependencies.
- If approved, migrate/transform records, compare counts and rights metadata, then disable old writes with rollback path.
- No drop until signed off.

### Batch 3 — editorial model
- Review founding content, media assets, announcements and press releases.
- Preserve distinct editorial, legal, approval and rights semantics.

### Batch 4 — visitor booking lifecycle
- Keep request intake distinct from formal registration.
- Define idempotent request-to-registration conversion and audit trail before payment/pass/refund/check-in activation.

### Batch 5 — migration-source recovery
- Recover trusted SQL for missing live versions or prepare a verified baseline in a separate recovery branch.
- Reconcile 13 unrecorded active migrations individually.
- Rebuild from empty disposable database before any remote migration metadata changes.

## 7. Required test gates after every batch

1. `npm run typecheck`.
2. `npm run lint`.
3. `npm run build`.
4. Database integrity: FK/orphan checks, constraints, RLS/policies/grants, and row-count comparisons for schema/data changes.
5. Automated regression tests. **Not currently available:** package.json has no test script or test-runner dependency. Add test infrastructure before claiming regression tests passed.
6. Route/link smoke tests and desktop/mobile browser QA for public-facing changes.
7. Record commit SHA, CI run, DB checks, test output and remaining gaps.

## 8. Safety and sign-off
- No source files deleted.
- No tables, views, functions, policies, triggers, grants or records modified.
- No migrations applied, repaired or replayed.
- No merge or deployment.
- Phase 1 and browser visitor-journey acceptance remain open.


## 10. Implemented consolidation and security batches (updated 11 December 2026)

### Batch 1 — source cleanup
- Removed four unreferenced source modules: `PlaceholderPage.tsx`, `SiteWelcome.tsx`, `FireworksReveal.tsx`, and `RequireAuth.tsx`.
- Made `CyclePage.tsx` the single detailed owner of the annual migration phase timeline; `ExplorePage.tsx` now links to it.
- Removed duplicate primary-navigation entries while preserving their destination routes.
- Added `tests/route-contracts.test.mjs` and CI step `npm run test:regression`.
- CI passed: run 48835201252.

### Batch 2 — shared visual story records
- Added `src/data/visual-stories.ts`.
- Homepage and Visual Stories now consume the same five repeated records: Mara River crossing, Victoria Falls, elephant, sunrise and Diani coast.
- Regression tests assert one source for these repeated media URLs and metadata.
- CI passed: run 48835653116.

### Batch 3 — shared Kenya day framework
- Added `src/data/kenya-experience.ts` as the canonical source for the proposed 23–25 July 2027 day labels, chapter themes and shared date structure.
- `ExperiencePages.tsx` and `EventCalendarPage.tsx` now consume the same day framework while retaining page-specific explanatory copy.
- Regression test asserts one owner for the day-theme data.
- Initial test assertion was over-broad (it rejected a legitimate Saturday reference in another proposed presentation); it was narrowed to test data ownership. The corrected suite and CI passed: run 48836436577.

### Batch 4 — browser-role privilege hardening
A direct ACL inspection found effective browser-role privileges that bypassed RLS:
- `authenticated` had TRUNCATE on 128 public base tables.
- `anon` had TRUNCATE and direct DML on 8 public base tables.
- Browser roles also had REFERENCES, TRIGGER and PostgreSQL 17 MAINTAIN privileges on numerous public tables.

Applied and source-controlled migration:
- `20261211173255_revoke_unsafe_public_browser_table_privileges.sql`
- Live migration record: `20261211173255`.

Post-migration verification:
- 0 public base tables with effective browser-role TRUNCATE.
- 0 public base tables with effective browser-role REFERENCES, TRIGGER or MAINTAIN.
- 0 public base tables with effective anonymous INSERT, UPDATE or DELETE.
- RLS remains enabled on all 151 tables.
- Authenticated INSERT/UPDATE/DELETE grants remain subject to table RLS policies.

**Updated:** default privileges owned by `postgres` are now corrected for public tables, sequences and functions and verified to exclude `PUBLIC`, `anon` and `authenticated`. Defaults owned by `supabase_admin` remain broad and unresolved because the connected database session cannot assume that role. Do not create new public objects under `supabase_admin` until a project-owner/supabase_admin session applies the corresponding revokes.

Security advisor snapshot still reports:
- Leaked-password protection disabled.
- `public.event_booking_requests` has RLS enabled and no policies; its intended write path is the service-role `event-booking-intake` Edge Function. Confirm grants and function validation remain least-privilege.

### Current migration totals
- Live applied records: **87**.
- Active SQL files: **55**.
- Exact timestamp matches: **42**.
- Active migration names present in live history: **55/55** (13 have different timestamps).
- Live migration names with no active source SQL: **33**.

## 11. Privilege-default and migration-source follow-up (11 December 2026)

### Default privileges
- Applied `20261211182233_revoke_postgres_owned_public_default_browser_privileges` and committed its exact SQL source.
- Verified the `postgres` defaults for public tables, sequences and functions now grant only to the owner and `service_role`; `PUBLIC`, `anon` and `authenticated` are absent.
- Verified `supabase_admin` defaults still include `anon` and `authenticated` for tables, sequences and functions. The active SQL connection is `postgres`, not a superuser, and cannot assume `supabase_admin`; no safe in-chat privilege escalation is available.
- Required owner action: run the following in the Supabase SQL Editor as `supabase_admin` / project owner, then verify `pg_default_acl` before creating further objects under that owner:

```sql
ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public REVOKE ALL PRIVILEGES ON TABLES FROM PUBLIC, anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public REVOKE ALL PRIVILEGES ON SEQUENCES FROM PUBLIC, anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC, anon, authenticated;
```

### Migration source recovery
- Recomputed alignment by both exact version and migration name from the live migration list and repository directory.
- All 55 active repository migration names have live counterparts; 13 differ only by timestamp. The earlier 13 “unapplied” classification is withdrawn.
- 33 live migration names remain without active SQL source. Representative GitHub history lookups did not find their original files; archived legacy SQL is not a substitute.
- No source reconstruction, replay, remote repair, legacy-table drop or production-data mutation was performed.
