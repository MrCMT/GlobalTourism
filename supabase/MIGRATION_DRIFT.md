# Live Supabase migration alignment

**Project:** `sxjtwgwcxusxebweapod`  
**Checked:** 11 December 2026  
**Development branch:** `feat/kenya-spectacle-bookings-payments`  
**Branch head at audit:** `b7fb80e15370517f0167a6ac28c8a412d3931939`

## Current state

- Live database migration history: **54** versions.
- Active migration files in this branch: **22**.
- Active repository migrations not recorded in the live database: **0**.
- Live migration versions with no matching source file in this branch: **32**.
- Legacy, unapplied migrations moved out of the active queue: **10**.

The active migration files now match the live database history for every file present in this branch. The repository is still **not a complete, reproducible source of the live schema** because 32 original live migration source files are absent. A search across all available GitHub branches did not locate those original SQL files. The live migration-history table records applied versions and names, not the original SQL bodies, so the missing files cannot be reconstructed from that history table alone.

## Important operating rule

**Do not run `supabase db push` or attempt a fresh-project migration replay from this branch yet.** The missing historical SQL must be recovered from the original change history or a trusted database backup. Do not recreate missing migrations from their names alone.

## Live migrations missing from the repository

- `20261201164358` — gkme_001_institutional_foundation
- `20261201164429` — gkme_002_participation_education
- `20261201164502` — gkme_003_commerce_finance
- `20261201164536` — gkme_004_access_operations_support
- `20261201164630` — gkme_005_ecosystem_partners_content
- `20261201164711` — gkme_006_impact_reporting_storage
- `20261201164826` — gkme_007_access_control_hardening
- `20261201164849` — gkme_008_campaign_edition_admin
- `20261201164914` — gkme_009_security_and_fk_indexes
- `20261201195645` — gkme_010_complete_operational_domain_modules
- `20261201195706` — gkme_011_complete_foreign_key_index_coverage
- `20261201195759` — gkme_012_split_steward_policies_by_command
- `20261201195836` — gkme_013_finish_fk_indexes_and_secure_views
- `20261201195904` — gkme_014_consolidate_governance_and_owner_policies
- `20261201195936` — gkme_015_consolidate_owner_and_steward_policies
- `20261201200011` — gkme_016_transactional_booking_capacity_controls
- `20261201200054` — gkme_017_maintain_updated_timestamps
- `20261201200812` — gkme_018_advisor_fk_index_fixes
- `20261201201108` — gkme_destination_intelligence_catalogue
- `20261201201159` — gkme_destination_visitation_metrics
- `20261201201233` — gkme_destination_catalogue_rls_policy_optimization
- `20261201201256` — gkme_tourism_licence_verification_workflow
- `20261202031555` — gkme_tourism_accreditation_evidence_and_destination_links
- `20261202031654` — gkme_tourism_directory_policy_and_fk_index_fixes
- `20261202032246` — gkme_migration_ecology_intelligence_core
- `20261202032343` — gkme_migration_observation_submission_rls
- `20261202032421` — gkme_migration_intelligence_rls_performance_hardening
- `20261202032501` — gkme_migration_intelligence_least_privilege_grants
- `20261202032700` — gkme_data_gap_register_and_governance
- `20261202033206` — gkme_migration_intelligence_global_experience_platform
- `20261205175156` — explicit_deny_policies_for_internal_tables
- `20261205175805` — add_missing_foreign_key_indexes

## Archived legacy migrations

These files were moved to `supabase/archive/legacy-migrations/` because they are not applied to the live project and target obsolete or superseded structures, including the former `intelligence_*` and `observations` tables. They must not be replayed against the current live database.

- `20261202065951_create_intelligence_tables.sql`
- `20261202070024_alter_evidence_published_on_to_text.sql`
- `20261202070046_seed_intelligence_content.sql`
- `20261202070544_create_counties_reference.sql`
- `20261202070556_create_observations_table.sql`
- `20261202074123_revoke_write_grants_public_content_tables.sql`
- `20261202074212_tighten_observations_privileges.sql`
- `20261203031559_20261203100000_reverse_phase4_reviewer_roles.sql.sql`
- `20261205074522_20261205080000_create_media_assets_and_campaign_media_bucket.sql.sql`
- `20261205074533_20261205081000_campaign_media_storage_policies.sql.sql`

## Corrective migrations represented in this branch

- `20261210112025_grant_anon_role_check_for_public_rls.sql`
- `20261210112239_event_booking_requests.sql`
- `20261210113350_harden_anon_read_only_and_observation_permissions.sql`
- `20261210113555_restrict_public_observation_columns.sql`
- `20261210113651_secure_public_observation_feed_view.sql`
- `20261210113843_least_privilege_public_select_columns.sql`
- `20261210114053_clear_unconfirmed_public_office_address.sql`
- `20261210115026_restore_public_migration_feed_permissions_and_overview.sql`
- `20261210115424_replace_public_definer_views_with_scoped_rpcs.sql`
- `20261210115605_move_public_rpcs_to_private_helpers.sql`

## Next reconciliation work

1. Recover the original SQL for the 32 missing live migration versions from the project history or a trusted database backup.
2. Review recovered SQL against the live schema before adding it to version control.
3. Create a verified baseline for new environments only after the complete dependency order is understood.
4. Re-run schema, RLS, grants, and Edge Function checks before any deployment or migration replay.


## Founding declaration content (11 December 2026)

The migration `20261211090000_founding_declaration_content.sql` adds two editorial data tables: `founding_story_regions` and `founding_story_pillars`. Both have RLS enabled. Anonymous and authenticated clients have SELECT only, and the policies expose published rows only. Public INSERT/UPDATE/DELETE permissions are not granted. Five region records and five spectacle-pillar records are seeded. The Founding Declaration page reads these records through Supabase and retains static editorial fallbacks if the content query is temporarily unavailable.

This is a controlled, migration-managed content model, not yet an editorial CMS. Do not grant browser-side write permissions until a dedicated editor role, review workflow, audit trail and media-rights process have been designed.
