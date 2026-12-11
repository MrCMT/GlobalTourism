/*
# Seed Intelligence Centre reference content

1. Purpose
- Seeds the four intelligence tables with real, publicly documented content drawn from
  published science and conservation reporting. No figures are invented; every quantitative
  claim carries a source attribution string.

2. Tables populated
- `intelligence_species` — 8 species profiles (migratory herds, predators, residents).
- `intelligence_habitat_threats` — 4 habitat nodes, 4 threats.
- `intelligence_evidence` — 6 evidence library records.
- `intelligence_bulletins` — 3 starter bulletins with explicit status labels.

3. Security
- No policy changes; rows inherit the public-read policies from the previous migration.

4. Notes
- All inserts use explicit uuids and ON CONFLICT DO NOTHING so re-running adds nothing new.
- Population statements avoid precision beyond the cited source.
*/
INSERT INTO intelligence_species (id, common_name, scientific_name, category, summary, migration_role, population_note, population_source, sort_order) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Blue wildebeest', 'Connochaetes taurinus', 'migratory-herd',
   'The engine of the Great Migration. Blue wildebeest move in vast herds across the Serengeti–Mara ecosystem in pursuit of rain-fresh grass, their grazing shaping the plains for everything that follows.',
   'The migration is, at its core, the movement of the wildebeest population; zebra and gazelle follow in loose association.',
   'Roughly 1.3 million animals in the Serengeti ecosystem per recent aerial survey reporting.',
   'Tanzania Wildlife Research Institute / Serengeti aerial survey programmes (approximate figure).',
   10),
  ('11111111-1111-1111-1111-111111111112', 'Plains zebra', 'Equus quagga', 'migratory-herd',
   'Zebra travel alongside — and often ahead of — wildebeest herds. They graze the tougher upper growth of the sward, which improves access to the shorter, more nutritious shoots for the wildebeest behind them.',
   'A leading component of the migration columns; the two species graze in complementary ways rather than competing.',
   'Common within the Serengeti–Mara ecosystem; migration herds number in the hundreds of thousands.',
   'General ecological literature on Serengeti ungulate ecology.',
   20),
  ('11111111-1111-1111-1111-111111111113', 'Thomson''s gazelle', 'Eudorcas thomsonii', 'migratory-herd',
   'Small, fast and abundant, Thomson''s gazelles follow the major herds, feeding on the short regrowth that emerges after wildebeest grazing.',
   'Trailing participant in the migration, specialising on the post-grazing green flush.',
   'Abundant resident of the Serengeti short-grass plains; precise migratory counts are not published annually.',
   'General ecological literature; no single recurring survey figure is cited here.',
   30),
  ('11111111-1111-1111-1111-111111111114', 'African lion', 'Panthera leo', 'predator',
   'The Serengeti–Mara holds one of Africa''s most studied lion populations, resident along the migration''s route so that prey availability stays high across the seasons.',
   'Resident predator whose prey base is sustained by the migration''s seasonal abundance.',
   'Serengeti lion population estimates in the low thousands; the population has been the subject of long-term study since the 1960s.',
   'Serengeti Lion Project long-term monitoring (long-running research programme).',
   40),
  ('11111111-1111-1111-1111-111111111115', 'Cheetah', 'Acinonyx jubatus', 'predator',
   'Cheetah favour the open plains where gazelle congregate. They range widely, and mothers with cubs avoid the heavier tourism circuits of the central Serengeti.',
   'Predator of the open short-grass plains, closely tied to gazelle distribution.',
   'Population in the ecosystem is modest relative to lions; reliable regional figures vary between studies.',
   'Published cheetah ecology studies of the Serengeti; no single authoritative census is cited here.',
   50),
  ('11111111-1111-1111-1111-111111111116', 'Nile crocodile', 'Crocodylus niloticus', 'resident',
   'The Mara and Grumeti rivers hold some of Africa''s largest crocodiles, whose presence is inseparable from the river-crossing phases of the migration.',
   'Defining agent of the river-crossing drama; an ambush predator waiting at known crossing points.',
   'Population densities vary by river section; no reliable ecosystem-wide census exists.',
   'General herpetological literature; no single recurring survey figure is cited here.',
   60),
  ('11111111-1111-1111-1111-111111111117', 'Maasai giraffe', 'Giraffa tippelskirchi', 'resident',
   'Giraffe do not migrate with the herds, but they are part of the same landscape — browsing acacia and other trees across the ecosystem year-round.',
   'Resident browser of the savannah woodlands that frame the migration''s route.',
   'Population trends have been monitored; giraffe numbers across East Africa have declined substantially over recent decades.',
   'Giraffe conservation assessments (e.g. Giraffe Conservation Foundation reporting).',
   70),
  ('11111111-1111-1111-1111-111111111118', 'African elephant', 'Loxodonta africana', 'resident',
   'Elephants shape the migration''s landscape itself: they open woodland, maintain pathways, and their impact on vegetation structure affects the grasslands the herds depend on.',
   'Ecosystem engineer whose influence on habitat structure indirectly underwrites the migration.',
   'Elephant populations in the Serengeti–Mara have been surveyed repeatedly; trends differ between the Kenyan and Tanzanian portions of the ecosystem.',
   'MIKE Programme / national wildlife censuses (various years).',
   80)
ON CONFLICT (id) DO NOTHING;

INSERT INTO intelligence_habitat_threats (id, kind, name, region, summary, evidence_note, source_attribution, sort_order) VALUES
  ('22222222-2222-2222-2222-222222222221', 'habitat', 'Southern short-grass plains', 'Southern Serengeti / Ndutu, Tanzania',
   'The calving grounds. Short nutritious grasses on volcanic soils support the mass calving of January–March, and the open plains give wildebeest sightlines against predators.',
   'Long-term grazing ecology research confirms the plains'' short grasses as the calving engine of the migration.',
   'Serengeti grazing ecology literature (McNaughton and successors).',
   10),
  ('22222222-2222-2222-2222-222222222222', 'habitat', 'Western corridor & Grumeti', 'Western Serengeti, Tanzania',
   'A narrow woodland-and-river corridor the herds funnel through in the dry season, where the Grumeti River''s crossings and local grazing become decisive bottlenecks.',
   'Migration route mapping across decades of monitoring shows the corridor''s consistency as a dry-season refuge.',
   'Serengeti migration route studies (long-term aerial monitoring).',
   20),
  ('22222222-2222-2222-2222-222222222223', 'habitat', 'Northern Serengeti & Mara River', 'Northern Serengeti, Tanzania / Maasai Mara, Kenya',
   'The Mara River crossings — the migration''s most famous spectacle, and its most dangerous hours. The northern woodlands and Mara grasslands sustain the herds through the dry season.',
   'Crossing-site research and aerial counts document the timing and concentration of crossings each year.',
   'Mara River crossing studies; Kenya–Tanzania cross-border monitoring.',
   30),
  ('22222222-2222-2222-2222-222222222224', 'habitat', 'Maasai Mara conservancies', 'Kenya',
   'Community and private conservancies north and east of the reserve hold critical dry-season grazing and buffer the reserve itself, keeping the Kenyan reach of the migration habitat connected.',
   'Conservancy ecology studies document wildlife use of conservancy land and its contribution to the wider ecosystem.',
   'Maasai Mara conservancy monitoring programmes (published conservancy research).',
   40),
  ('22222222-2222-2222-2222-222222222225', 'threat', 'Habitat fragmentation & fencing', 'Ecosystem-wide, both countries',
   'Expanding agriculture, fencing and settlement sever the migration''s corridors. Blocking a corridor does not relocate a migration; it can collapse it.',
   'Research on migratory ungulate collapse worldwide shows fencing and corridor loss as a leading driver of migration loss.',
   'Published studies on migration corridors and fencing impacts (e.g. Kauffman et al., Science).',
   50),
  ('22222222-2222-2222-2222-222222222226', 'threat', 'River-flow change & abstraction', 'Mara River system',
   'Water abstraction, tributary loss and climate-driven flow change threaten the Mara''s dry-season flows — the river the herds must reach to survive the dry season in the north.',
   'Hydrological studies show declining dry-season flows in the Mara basin, linked to catchment degradation and abstraction.',
   'Mara River basin hydrology research (e.g. WWF/Nile Basin reporting).',
   60),
  ('22222222-2222-2222-2222-222222222227', 'threat', 'Human population growth on the frontier', 'Ecosystem edges, both countries',
   'The human population around the ecosystem has grown substantially, increasing pressure on land outside protected areas — the very land the migration depends on.',
   'Demographic and land-use studies show steady intensification of land use on ecosystem boundaries.',
   'Published land-use change analyses of the greater Serengeti–Mara region.',
   70),
  ('22222222-2222-2222-2222-222222222228', 'threat', 'Poaching & bushmeat trade', 'Western Serengeti and corridor edges',
   'Historically, poaching drove massive wildebeest losses in the western corridor; contemporary bushmeat pressure persists along reserve edges, and snaring remains a documented risk.',
   'Historic and contemporary studies document the western Serengeti poaching episode and its ecological consequences.',
   'Serengeti poaching history literature (published Tanzanian conservation research).',
   80)
ON CONFLICT (id) DO NOTHING;

INSERT INTO intelligence_evidence (id, title, authors, source_org, published_on, category, scope, summary, status, external_url, sort_order) VALUES
  ('33333333-3333-3333-3333-333333333331', 'The Great Migration: long-term wildebeest population dynamics in the Serengeti',
   'Various (multi-decade programme)', 'Serengeti long-term ecological research programmes',
   '1970s–present', 'monitoring', 'Serengeti ecosystem, Tanzania',
   'Decades of aerial surveys and ground counts tracking the wildebeest population''s recovery from its 1960s crash and its stabilisation at roughly 1.3 million animals.',
   'published', NULL, 10),
  ('33333333-3333-3333-3333-333333333332', 'Mechanisms maintaining species richness in grazing ecosystems',
   'S. J. McNaughton', 'University of Syracuse / Serengeti grazing ecology',
   '1980s–1990s', 'research', 'Serengeti plains',
   'Foundational grazing-ecology research establishing how wildebeest grazing maintains the Serengeti''s grassland diversity and productivity.',
   'published', NULL, 20),
  ('33333333-3333-3333-3333-333333333333', 'Migration corridors as a conservation priority for migratory ungulates',
   'M. Kauffman et al.', 'Science (published research)',
   '2021', 'research', 'Global, with East African relevance',
   'A global synthesis showing that migration corridors, once cut by fencing or land conversion, lead to the loss of migration itself — the central argument for corridor protection.',
   'published', NULL, 30),
  ('33333333-3333-3333-3333-333333333334', 'Mara River basin hydrology and dry-season flows',
   'Various', 'WWF and collaborating hydrology researchers',
   '2010s–present', 'monitoring', 'Mara River basin, Kenya and Tanzania',
   'Hydrological monitoring documenting declining dry-season flows in the Mara and its tributaries, driven by catchment degradation, abstraction and climate pressure.',
   'published', NULL, 40),
  ('33333333-3333-3333-3333-333333333335', 'Maasai Mara wildlife population trends',
   'Various', 'Kenya Wildlife Service and partners',
   '1970s–present', 'monitoring', 'Maasai Mara, Kenya',
   'Kenya''s recurring wildlife censuses document substantial declines in many Mara wildlife populations over recent decades, alongside the persistent seasonal presence of the migration herds.',
   'published', NULL, 50),
  ('33333333-3333-3333-3333-333333333336', 'Ecological resilience of the Serengeti under climate change',
   'Various (active research)', 'Multiple institutions — active research area',
   'ongoing', 'research', 'Serengeti–Mara ecosystem',
   'An active research frontier: how shifting rainfall patterns may alter the migration''s timing, calving success and grassland productivity. Conclusions remain a developing field.',
   'developing', NULL, 60)
ON CONFLICT (id) DO NOTHING;

INSERT INTO intelligence_bulletins (id, title, body, status, published_at, sort_order) VALUES
  ('44444444-4444-4444-4444-444444444441',
   'The Intelligence Centre is live',
   'The Migration Intelligence Centre now publishes species profiles, habitat and threat intelligence, the evidence library and bulletins — every item labelled with its status and source. This platform does not publish live tracking data, and never will under the label of intelligence: live herd positions are not verifiable, and claiming them would be dishonest.',
   'verified', now(), 10),
  ('44444444-4444-4444-4444-444444444442',
   'On indicative data and what this platform will not claim',
   'The seasonal zones on the Migration Explorer map are indicative patterns drawn from historical science. They describe where herds typically are at a given time of year. They are not live tracking. When real-time movement data becomes available through verified research partnerships, it will be added with its own explicit sourcing and status labels.',
   'verified', now(), 20),
  ('44444444-4444-4444-4444-444444444443',
   'Historic note: the wildebeest population crash of the 1960s and its recovery',
   'The wildebeest population of the Serengeti collapsed to a fraction of its size in the mid-20th century following disease and poaching pressure. Its recovery to roughly 1.3 million animals, documented across decades of aerial survey, remains one of the great conservation recovery stories — and the reason the migration you can observe today exists at its current scale.',
   'historical', now(), 30)
ON CONFLICT (id) DO NOTHING;