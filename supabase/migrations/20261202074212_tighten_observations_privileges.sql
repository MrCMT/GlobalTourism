/*
# Tighten observations table privileges

1. Purpose
   The observations table lets signed-in visitors submit wildlife observations
   and view their own. The anon (signed-out) role held INSERT, UPDATE and
   DELETE privileges it never uses - those writes are already blocked by the
   policies, but the unused grants violate least-privilege and widen the
   surface if a future policy mistake is ever made.

2. Tables modified (no data or column changes - privileges only)
   - observations

3. Security changes
   - REVOKE INSERT, UPDATE, DELETE ON observations FROM anon.
   - anon keeps SELECT (public verified observations feed).
   - authenticated keeps its existing grants: insert own observations and
     view own rows, exactly as the policies define.
   - service_role retains full access for moderation/backend use.

4. Notes
   - Non-destructive: no rows, columns, or policies are changed.
   - Note: authenticated users currently can update/delete their own
     submissions only via direct table access; no UPDATE/DELETE policies
     exist, so no such writes are possible for anyone through the API.
*/

REVOKE INSERT, UPDATE, DELETE ON observations FROM anon;
