-- Allow anonymous requests to evaluate public-read RLS policies that include the staff-role helper.
-- The helper is SECURITY DEFINER, uses auth.uid(), and returns false for anonymous visitors.
-- This does not grant access to private tables or change any row-level security policy.
GRANT USAGE ON SCHEMA private TO anon;
GRANT EXECUTE ON FUNCTION private.has_role(text[], uuid, uuid) TO anon;
