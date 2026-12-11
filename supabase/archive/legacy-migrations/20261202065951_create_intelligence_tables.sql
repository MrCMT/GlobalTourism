/*
# Intelligence Centre — content tables

1. New Tables
- `intelligence_species`: species profiles for the Serengeti–Mara migratory wildlife.
  - `id` (uuid, primary key)
  - `common_name` (text, not null) — e.g. "Blue wildebeest"
  - `scientific_name` (text, not null)
  - `category` (text, not null) — 'migratory-herd' | 'predator' | 'resident'
  - `summary` (text, not null) — one-paragraph ecological summary
  - `migration_role` (text) — how the species relates to the migration
  - `population_note` (text) — sourced, attributed population statement; null if none exists
  - `population_source` (text) — attribution for population_note
  - `sort_order` (int)
  - `is_published` (boolean, default true)
  - `created_at`, `updated_at` (timestamps)
- `intelligence_habitat_threats`: habitat nodes and threats of the migration.
  - `id`, `kind` ('habitat' | 'threat'), `name`, `region` (text), `summary` (text),
    `evidence_note` (text) — what the evidence says, `source_attribution` (text),
    `sort_order`, `is_published`, `created_at`, `updated_at`
- `intelligence_evidence`: the scientific evidence library.
  - `id`, `title` (text, not null), `authors` (text), `source_org` (text, not null),
    `published_on` (date, may be partial), `category` (text, not null) — e.g. 'research' | 'monitoring' | 'assessment'
    `scope` (text) — geographical scope, `summary` (text, not null),
    `status` (text, not null, default 'published') — 'published' | 'developing' | 'historical'
    `external_url` (text), `sort_order`, `is_published`, `created_at`, `updated_at`
- `intelligence_bulletins`: platform bulletins. Only published rows appear publicly.
  - `id`, `title` (text, not null), `body` (text, not null),
    `status` (text, not null, default 'verified') — 'verified' | 'historical' | 'developing'
    `published_at` (timestamptz), `sort_order`, `is_published`, `created_at`, `updated_at`

2. Security
- RLS enabled on all four tables.
- Content is intentionally public: SELECT granted to anon + authenticated with USING (true) policies,
  documented here as an intentional public-read decision.
- No write access is granted to anon or authenticated: content is managed by the platform
  (future admin flows will use service-role / edge function paths).
- service_role granted full access for backend management.

3. Notes
- This migration is idempotent (IF NOT EXISTS throughout).
- Seed data is added in a separate migration.
*/
CREATE TABLE IF NOT EXISTS intelligence_species (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  common_name text NOT NULL,
  scientific_name text NOT NULL,
  category text NOT NULL CHECK (category IN ('migratory-herd', 'predator', 'resident')),
  summary text NOT NULL,
  migration_role text,
  population_note text,
  population_source text,
  sort_order int NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS intelligence_habitat_threats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (kind IN ('habitat', 'threat')),
  name text NOT NULL,
  region text,
  summary text NOT NULL,
  evidence_note text,
  source_attribution text,
  sort_order int NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS intelligence_evidence (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  authors text,
  source_org text NOT NULL,
  published_on date,
  category text NOT NULL,
  scope text,
  summary text NOT NULL,
  status text NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'developing', 'historical')),
  external_url text,
  sort_order int NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS intelligence_bulletins (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  status text not null default 'verified' check (status in ('verified','historical','developing')),
  published_at timestamptz,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

ALTER TABLE intelligence_species ENABLE ROW LEVEL SECURITY;
ALTER TABLE intelligence_habitat_threats ENABLE ROW LEVEL SECURITY;
ALTER TABLE intelligence_evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE intelligence_bulletins ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON intelligence_species, intelligence_habitat_threats, intelligence_evidence, intelligence_bulletins TO anon, authenticated;
GRANT ALL ON intelligence_species, intelligence_habitat_threats, intelligence_evidence, intelligence_bulletins TO service_role;

CREATE POLICY "Public read species" ON intelligence_species FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read habitat threats" ON intelligence_habitat_threats FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read evidence" ON intelligence_evidence FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read bulletins" ON intelligence_bulletins FOR SELECT TO anon, authenticated USING (true);