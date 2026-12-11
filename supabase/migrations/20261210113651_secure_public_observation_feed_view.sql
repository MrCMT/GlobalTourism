-- This is an intentionally public, sanitised projection. Keep the view owner as
-- the execution identity so anonymous users need only SELECT on the view, not
-- table-level SELECT on the underlying private observation records.
ALTER VIEW public.migration_public_observation_feed
  SET (security_invoker = false, security_barrier = true);
