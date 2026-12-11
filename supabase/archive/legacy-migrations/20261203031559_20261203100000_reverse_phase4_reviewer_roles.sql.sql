/*
# Reverse Phase 4: remove reviewer roles and review workflow

1. Purpose
   Rolls back the reviewer role structure and observation review workflow
   created for Phase 4, at the product owner's direction. Returns the
   database to its pre-Phase-4 state.

2. Objects removed
   - Reviewer policies on `observations`
     ("Reviewers can view all observations", "Reviewers can review observations")
   - Column-restricted UPDATE grant on `observations` to authenticated
   - `has_role(text)` function
   - `user_roles` table (was created empty this phase; no data lost)

3. Objects unchanged
   - `observations` core policies (public verified read, owner select,
     owner insert with submitted status) remain exactly as before.
   - All intelligence tables, counties, and their policies untouched.
   - No submitted observation data is affected.

4. Notes
   - Non-destructive to user data: user_roles existed only in this phase and
     held no rows.
*/

DROP POLICY IF EXISTS "Reviewers can view all observations" ON public.observations;
DROP POLICY IF EXISTS "Reviewers can review observations" ON public.observations;

REVOKE UPDATE (status, review_notes, reviewed_by, reviewed_at, is_public)
ON public.observations FROM authenticated;

DROP FUNCTION IF EXISTS public.has_role(text);

DROP TABLE IF EXISTS public.user_roles;
