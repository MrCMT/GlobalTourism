-- Restore least-privilege public read access for the deployed migration intelligence feed.
GRANT SELECT (taxonomic_group) ON public.migration_species TO anon;

GRANT SELECT (
  phase_code, phase_name, approximate_start_month, approximate_end_month,
  principal_region, countries, ecological_driver, species_notes,
  variability_caveat, source_name, source_url, evidence_status
) ON public.migration_cycle_phases TO anon;

GRANT SELECT (node_code, country_code, habitat_type)
  ON public.migration_habitat_nodes TO anon;
GRANT SELECT (threat_code, affected_process)
  ON public.migration_threat_evidence TO anon;

GRANT SELECT (
  survey_name, survey_date, species, estimated_count, geographic_scope,
  method, source_name, source_url, estimate_notes, evidence_status
) ON public.migration_population_estimates TO anon;

GRANT SELECT (
  slug, title, description, learning_level, language_code, topic,
  estimated_minutes, content_markdown, source_urls, evidence_status, publication_status
) ON public.migration_learning_modules TO anon;

GRANT SELECT (
  slug, title, experience_type, country_code, region_name, related_phase_code,
  description, responsible_practice, safety_guidance, access_guidance,
  no_sighting_guarantee, source_urls, verification_status, publication_status
) ON public.migration_experience_guides TO anon;

GRANT SELECT (
  slug, title, summary, geography, species, valid_from, valid_until
) ON public.migration_intelligence_bulletins TO anon;

-- Public aggregate view: owner-executed, read-only, and limited to aggregate counts.
CREATE OR REPLACE VIEW public.migration_platform_public_overview
WITH (security_invoker = false, security_barrier = true)
AS
SELECT
  (SELECT count(*) FROM public.migration_species WHERE evidence_status = 'source_supported') AS supported_species_count,
  (SELECT count(*) FROM public.migration_cycle_phases WHERE evidence_status = 'source_supported') AS supported_cycle_phases_count,
  (SELECT count(*) FROM public.migration_habitat_nodes WHERE evidence_status = 'source_supported') AS supported_habitat_nodes_count,
  (SELECT count(*) FROM public.migration_threat_evidence WHERE evidence_status = 'source_supported') AS supported_threat_records_count,
  (SELECT count(*) FROM public.migration_population_estimates WHERE evidence_status = 'published_source') AS published_population_estimates_count,
  (SELECT count(*) FROM public.migration_observation_records
    WHERE is_public = true AND verification_status = 'verified' AND sensitive_species = false
      AND location_precision IN ('regional', 'county')
      AND latitude_approx IS NULL AND longitude_approx IS NULL) AS verified_public_observations_count,
  (SELECT count(*) FROM public.migration_intelligence_bulletins
    WHERE publication_status = 'published' AND evidence_status IN ('source_supported', 'verified')) AS published_bulletins_count,
  (SELECT count(*) FROM public.migration_learning_modules
    WHERE publication_status = 'published' AND evidence_status IN ('source_supported', 'verified')) AS published_learning_modules_count,
  (SELECT count(*) FROM public.migration_experience_guides
    WHERE publication_status = 'published' AND verification_status = 'verified') AS verified_experience_guides_count,
  (SELECT count(*) FROM public.global_campaign_activations
    WHERE status IN ('approved', 'scheduled', 'live', 'completed')) AS approved_global_activations_count;

REVOKE ALL ON public.migration_platform_public_overview FROM anon, authenticated;
GRANT SELECT ON public.migration_platform_public_overview TO anon, authenticated;
