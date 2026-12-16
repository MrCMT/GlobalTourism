/*
# Observations — submission and review pipeline

1. New Tables
- `observations`: community wildlife observations with a moderated review pipeline.
  - `id` (uuid, primary key)
  - `user_id` (uuid, not null, defaults to the authenticated user) — owner
  - `species_text` (text, not null) — free-text species name as reported
  - `species_common_name` / `species_scientific_name` (text, null) — canonicalised at verification
  - `county_id` (bigint, null, references counties) — optional Kenyan county
  - `location_text` (text, not null) — human-readable location description
  - `latitude` / `longitude` (numeric, null) — optional coordinates
  - `observed_on` (date, not null) — date of the sighting
  - `group_size` (int, null) — estimated count of animals
  - `behavior` (text, null) — what the animals were doing
  - `description` (text, not null) — the sighting narrative
  - `photo_url` (text, null) — optional photo link (storage integration comes later)
  - `status` (text, not null, default 'submitted') — 'submitted' | 'under_review' | 'verified' | 'rejected'
  - `review_notes` (text, null) — reviewer notes shown to the submitter
  - `reviewed_by` (uuid, null) — reviewer user id
  - `reviewed_at` (timestamptz, null)
  - `is_public` (boolean, not null, default false) — only true for verified rows made public
  - `created_at`, `updated_at` (timestamps)

2. Security
- RLS enabled on `observations`.
- INSERT: authenticated users may create rows for themselves (owner defaulted to auth.uid()).
- SELECT: owners see their own rows; verified+public rows are visible to everyone (anon + authenticated).
- UPDATE/DELETE: not granted to client roles — review is an admin/service process for now.
- Column-restricted INSERT grant: submitter cannot set status, review fields or is_public directly.

3. Notes
- A CHECK constraint on `status` keeps the pipeline values closed.
- Indexes on (status, is_public) for the public feed and (user_id, created_at) for "my observations".
- Idempotent (IF NOT EXISTS / DROP POLICY IF EXISTS).
*/
CREATE TABLE IF NOT EXISTS observations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  species_text text NOT NULL,
  species_common_name text,
  species_scientific_name text,
  county_id bigint REFERENCES counties(id),
  location_text text NOT NULL,
  latitude numeric(9,6),
  longitude numeric(9,6),
  observed_on date NOT NULL,
  group_size int,
  behavior text,
  description text NOT NULL,
  photo_url text,
  status text NOT NULL DEFAULT 'submitted'
    CHECK (status IN ('submitted', 'under_review', 'verified', 'rejected')),
  review_notes text,
  reviewed_by uuid REFERENCES auth.users(id),
  reviewed_at timestamptz,
  is_public boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_observations_public ON observations (status, is_public, observed_on DESC);
CREATE INDEX IF NOT EXISTS idx_observations_user ON observations (user_id, created_at DESC);

ALTER TABLE observations ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON observations TO anon, authenticated;
GRANT INSERT (user_id, species_text, species_common_name, species_scientific_name, county_id,
              location_text, latitude, longitude, observed_on, group_size, behavior,
              description, photo_url) ON observations TO authenticated;
GRANT ALL ON observations TO service_role;

DROP POLICY IF EXISTS "Anyone can view public verified observations" ON observations;
CREATE POLICY "Anyone can view public verified observations"
ON observations FOR SELECT
TO anon, authenticated
USING (is_public = true AND status = 'verified');

DROP POLICY IF EXISTS "Users can view own observations" ON observations;
CREATE POLICY "Users can view own observations"
ON observations FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Authenticated users can submit observations" ON observations;
CREATE POLICY "Authenticated users can submit observations"
ON observations FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id AND status = 'submitted' AND is_public = false);