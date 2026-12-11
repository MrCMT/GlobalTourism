-- Anonymous browser clients are read-only. Public submissions are handled by
-- authenticated or server-side Edge Functions, never direct anon table writes.
REVOKE INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER
  ON ALL TABLES IN SCHEMA public FROM anon;
REVOKE USAGE, SELECT, UPDATE
  ON ALL SEQUENCES IN SCHEMA public FROM anon;

-- Permit public observation reads only through the existing RLS rules.
GRANT SELECT ON public.migration_observation_records TO anon;

-- Authenticated contributors submit through the JWT-verified Edge Function.
-- The table's INSERT/UPDATE RLS policies continue to restrict each operation.
GRANT INSERT, UPDATE ON public.migration_observation_records TO authenticated;

-- The public view is read-only for client roles; its security_invoker setting
-- ensures the underlying observation-table RLS policy is still enforced.
REVOKE ALL ON public.migration_public_observation_feed FROM anon, authenticated;
GRANT SELECT ON public.migration_public_observation_feed TO anon, authenticated;
