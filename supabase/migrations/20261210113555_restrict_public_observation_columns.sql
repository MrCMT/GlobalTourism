-- Limit anonymous observation reads to the columns exposed by the safe public feed.
REVOKE SELECT ON public.migration_observation_records FROM anon;
GRANT SELECT (
  id,
  species,
  observed_on,
  broad_area,
  observation_notes,
  source_name,
  source_url,
  verification_status
) ON public.migration_observation_records TO anon;
