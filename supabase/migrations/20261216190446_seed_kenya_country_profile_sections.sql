-- AFRICA SPECTACLE — publish the existing Kenya country profile and its first public sections.
-- This moves already-public Kenya profile copy from the React fallback into the canonical country tables.
-- The other 53 African country profiles remain drafts; no unverified national content is published.

insert into public.country_profiles (
  country_code, title, tagline, introduction, publication_status, published_at, updated_at
)
values (
  'KE',
  'Kenya',
  'The founding home of AFRICA SPECTACLE',
  'Kenya is the founding home of AFRICA SPECTACLE. This permanent country profile brings together the country’s living planet, people, culture, places, enterprise and visitor information. It is distinct from the time-bound Kenya Experience 2027 edition.',
  'published',
  now(),
  now()
)
on conflict (country_code) do update
set title = excluded.title,
    tagline = excluded.tagline,
    introduction = excluded.introduction,
    publication_status = 'published',
    published_at = coalesce(public.country_profiles.published_at, now()),
    updated_at = now();

insert into public.country_profile_sections (
  country_code, section_key, title, summary, content, display_order,
  publication_status, published_at, updated_at
)
values
(
  'KE', 'living-planet', 'The Living Planet',
  'Explore Kenya’s ecosystems and wildlife, including the Kenyan chapter of the shared Serengeti–Mara Great Migration.',
  jsonb_build_object('icon','leaf','links',jsonb_build_array(
    jsonb_build_object('label','The Great Migration','to','/countries/kenya/living-planet/great-migration'),
    jsonb_build_object('label','Wildlife intelligence','to','/intelligence')
  )),
  1, 'published', now(), now()
),
(
  'KE', 'people-civilisations', 'People & Civilisations',
  'Kenya’s communities, histories, knowledge, identities and contemporary life.',
  jsonb_build_object('icon','users','links',jsonb_build_array(
    jsonb_build_object('label','Culture & creativity','to','/countries/kenya/culture')
  )),
  2, 'published', now(), now()
),
(
  'KE', 'culture-creativity', 'Culture & Creativity',
  'Food, music, heritage and creative expression across Kenya.',
  jsonb_build_object('icon','book-open','links',jsonb_build_array(
    jsonb_build_object('label','Explore culture & food','to','/countries/kenya/culture')
  )),
  3, 'published', now(), now()
),
(
  'KE', 'places-journeys', 'Places & Journeys',
  'Kenya’s destinations and visitor journeys, separate from any one national edition.',
  jsonb_build_object('icon','map-pin','links',jsonb_build_array(
    jsonb_build_object('label','Explore Kenya destinations','to','/countries/kenya/places'),
    jsonb_build_object('label','Travel information','to','/countries/kenya/travel')
  )),
  4, 'published', now(), now()
),
(
  'KE', 'business-enterprise', 'Business & Enterprise',
  'Kenyan enterprise, agriculture, innovation, production, trade and opportunity.',
  jsonb_build_object('icon','globe','links',jsonb_build_array(
    jsonb_build_object('label','Explore enterprise','to','/countries/kenya/business')
  )),
  5, 'published', now(), now()
),
(
  'KE', 'institutions-opportunities', 'Institutions & Opportunities',
  'Public-facing organisational profiles and opportunities are shown only when their information and publication status have been verified.',
  jsonb_build_object('icon','landmark','links',jsonb_build_array(
    jsonb_build_object('label','Institutional participation','to','/participate/partners')
  )),
  6, 'published', now(), now()
)
on conflict (country_code, section_key) do update
set title = excluded.title,
    summary = excluded.summary,
    content = excluded.content,
    display_order = excluded.display_order,
    publication_status = 'published',
    published_at = coalesce(public.country_profile_sections.published_at, now()),
    updated_at = now();
