/*
# Counties reference table

1. New Tables
- `counties`: Kenyan county reference list (47 counties), used for observation location tagging
  and any other Kenyan geography selectors.
  - `id` (bigint identity, primary key)
  - `name` (text, not null, unique)
  - `code` (text, not null, unique) — official county code
  - `region` (text, null) — former province grouping, informational

2. Security
- RLS enabled; public read (reference data) for anon + authenticated with USING (true),
  documented as intentional public-read.
- No client write access; service_role full access.

3. Notes
- Seeded with the 47 counties of Kenya (official names and codes).
- Idempotent: explicit ids + ON CONFLICT DO NOTHING.
- Sequence is advanced past the seeded ids so future inserts don't collide.
*/
CREATE TABLE IF NOT EXISTS counties (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE,
  code text NOT NULL UNIQUE,
  region text
);

ALTER TABLE counties ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON counties TO anon, authenticated;
GRANT ALL ON counties TO service_role;

DROP POLICY IF EXISTS "Public read counties" ON counties;
CREATE POLICY "Public read counties" ON counties FOR SELECT TO anon, authenticated USING (true);

INSERT INTO counties (id, name, code, region) OVERRIDING SYSTEM VALUE VALUES
  (1, 'Mombasa', '001', 'Coast'),
  (2, 'Kwale', '002', 'Coast'),
  (3, 'Kilifi', '003', 'Coast'),
  (4, 'Tana River', '004', 'Coast'),
  (5, 'Lamu', '005', 'Coast'),
  (6, 'Taita Taveta', '006', 'Coast'),
  (7, 'Garissa', '007', 'North Eastern'),
  (8, 'Wajir', '008', 'North Eastern'),
  (9, 'Mandera', '009', 'North Eastern'),
  (10, 'Marsabit', '010', 'Eastern'),
  (11, 'Isiolo', '011', 'Eastern'),
  (12, 'Meru', '012', 'Eastern'),
  (13, 'Tharaka Nithi', '013', 'Eastern'),
  (14, 'Embu', '014', 'Eastern'),
  (15, 'Kitui', '015', 'Eastern'),
  (16, 'Machakos', '016', 'Eastern'),
  (17, 'Makueni', '017', 'Eastern'),
  (18, 'Nyandarua', '018', 'Central'),
  (19, 'Nyeri', '019', 'Central'),
  (20, 'Kirinyaga', '020', 'Central'),
  (21, 'Murang''a', '021', 'Central'),
  (22, 'Kiambu', '022', 'Central'),
  (23, 'Turkana', '023', 'Rift Valley'),
  (24, 'West Pokot', '024', 'Rift Valley'),
  (25, 'Samburu', '025', 'Rift Valley'),
  (26, 'Trans Nzoia', '026', 'Rift Valley'),
  (27, 'Uasin Gishu', '027', 'Rift Valley'),
  (28, 'Elgeyo Marakwet', '028', 'Rift Valley'),
  (29, 'Nandi', '029', 'Rift Valley'),
  (30, 'Baringo', '030', 'Rift Valley'),
  (31, 'Laikipia', '031', 'Rift Valley'),
  (32, 'Nakuru', '032', 'Rift Valley'),
  (33, 'Narok', '033', 'Rift Valley'),
  (34, 'Kajiado', '034', 'Rift Valley'),
  (35, 'Kericho', '035', 'Rift Valley'),
  (36, 'Bomet', '036', 'Rift Valley'),
  (37, 'Kakamega', '037', 'Western'),
  (38, 'Vihiga', '038', 'Western'),
  (39, 'Bungoma', '039', 'Western'),
  (40, 'Busia', '040', 'Western'),
  (41, 'Siaya', '041', 'Nyanza'),
  (42, 'Kisumu', '042', 'Nyanza'),
  (43, 'Homa Bay', '043', 'Nyanza'),
  (44, 'Migori', '044', 'Nyanza'),
  (45, 'Kisii', '045', 'Nyanza'),
  (46, 'Nyamira', '046', 'Nyanza'),
  (47, 'Nairobi', '047', 'Nairobi')
ON CONFLICT (id) DO NOTHING;

SELECT setval('counties_id_seq', (SELECT MAX(id) FROM counties));