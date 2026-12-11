-- Keep SECURITY DEFINER execution helpers outside the exposed PostgREST schema.
-- Public RPCs remain SECURITY INVOKER and delegate to fixed-search-path private helpers.
CREATE OR REPLACE FUNCTION private.get_migration_public_observation_feed()
RETURNS TABLE (
  id uuid, species text, observed_on date, broad_area text,
  observation_notes text, source_name text, source_url text, verification_status text
)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $function$
  SELECT r.id, r.species, r.observed_on, r.broad_area, r.observation_notes,
         r.source_name, r.source_url, r.verification_status
  FROM public.migration_observation_records AS r
  WHERE r.is_public = true AND r.verification_status = 'verified'
    AND r.sensitive_species = false
    AND r.location_precision IN ('regional', 'county')
    AND r.latitude_approx IS NULL AND r.longitude_approx IS NULL
  ORDER BY r.observed_on DESC LIMIT 50;
$function$;
REVOKE ALL ON FUNCTION private.get_migration_public_observation_feed() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION private.get_migration_public_observation_feed() TO anon, authenticated;

CREATE OR REPLACE FUNCTION private.get_migration_platform_public_overview()
RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $function$
  SELECT jsonb_build_object(
    'supported_species_count', (SELECT count(*) FROM public.migration_species WHERE evidence_status = 'source_supported'),
    'supported_cycle_phases_count', (SELECT count(*) FROM public.migration_cycle_phases WHERE evidence_status = 'source_supported'),
    'supported_habitat_nodes_count', (SELECT count(*) FROM public.migration_habitat_nodes WHERE evidence_status = 'source_supported'),
    'supported_threat_records_count', (SELECT count(*) FROM public.migration_threat_evidence WHERE evidence_status = 'source_supported'),
    'published_population_estimates_count', (SELECT count(*) FROM public.migration_population_estimates WHERE evidence_status = 'published_source'),
    'verified_public_observations_count', (SELECT count(*) FROM public.migration_observation_records
      WHERE is_public = true AND verification_status = 'verified' AND sensitive_species = false
        AND location_precision IN ('regional', 'county') AND latitude_approx IS NULL AND longitude_approx IS NULL),
    'published_bulletins_count', (SELECT count(*) FROM public.migration_intelligence_bulletins
      WHERE publication_status = 'published' AND evidence_status IN ('source_supported', 'verified')),
    'published_learning_modules_count', (SELECT count(*) FROM public.migration_learning_modules
      WHERE publication_status = 'published' AND evidence_status IN ('source_supported', 'verified')),
    'verified_experience_guides_count', (SELECT count(*) FROM public.migration_experience_guides
      WHERE publication_status = 'published' AND verification_status = 'verified'),
    'approved_global_activations_count', (SELECT count(*) FROM public.global_campaign_activations
      WHERE status IN ('approved', 'scheduled', 'live', 'completed'))
  );
$function$;
REVOKE ALL ON FUNCTION private.get_migration_platform_public_overview() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION private.get_migration_platform_public_overview() TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.get_migration_public_observation_feed()
RETURNS TABLE (
  id uuid, species text, observed_on date, broad_area text,
  observation_notes text, source_name text, source_url text, verification_status text
)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = ''
AS $function$
  SELECT * FROM private.get_migration_public_observation_feed();
$function$;
REVOKE ALL ON FUNCTION public.get_migration_public_observation_feed() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_migration_public_observation_feed() TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.get_migration_platform_public_overview()
RETURNS jsonb
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = ''
AS $function$
  SELECT private.get_migration_platform_public_overview();
$function$;
REVOKE ALL ON FUNCTION public.get_migration_platform_public_overview() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_migration_platform_public_overview() TO anon, authenticated;
