/*
# Revoke public write privileges on content tables

1. Purpose
   The public content tables (intelligence species, habitat/threats, evidence,
   bulletins, and the counties reference list) are read-only for the app:
   only the platform team publishes content. The anon and authenticated roles
   previously held INSERT/UPDATE/DELETE privileges on these tables. Row Level
   Security already blocked any actual writes (only SELECT policies exist), but
   granting unused write privileges violates least-privilege. This migration
   removes them.

2. Tables modified (no data or column changes - privileges only)
   - intelligence_species
   - intelligence_habitat_threats
   - intelligence_evidence
   - intelligence_bulletins
   - counties

3. Security changes
   - REVOKE INSERT, UPDATE, DELETE FROM anon and authenticated on all five tables.
   - SELECT remains granted so the public pages continue to work unchanged.
   - service_role retains full access for administrative/backend use.
   - The observations table is intentionally untouched: it correctly allows
     authenticated users to insert their own observations.

4. Notes
   - This is non-destructive: no rows, columns, or policies are changed.
   - Content updates continue via service_role / dashboard / SQL as before.
*/

REVOKE INSERT, UPDATE, DELETE ON intelligence_species FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON intelligence_habitat_threats FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON intelligence_evidence FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON intelligence_bulletins FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON counties FROM anon, authenticated;
