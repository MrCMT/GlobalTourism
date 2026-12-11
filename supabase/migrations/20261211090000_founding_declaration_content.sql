-- Public, editorially governed AFRICA SPECTACLE founding declaration content.
-- Keep RLS enabled; only published records are readable by public roles.
-- Public, editorially governed content for the AFRICA SPECTACLE founding declaration.
-- Public clients may read published records only. Content changes are delivered
-- through reviewed migrations until a dedicated editorial CMS and role model exist.

create table if not exists public.founding_story_regions (
  slug text primary key,
  title text not null,
  subheading text not null,
  description text not null,
  image_url text not null,
  image_alt text not null,
  display_order smallint not null unique,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint founding_story_regions_slug_check check (slug ~ '^[a-z0-9-]+$'),
  constraint founding_story_regions_order_check check (display_order between 1 and 5)
);

create table if not exists public.founding_story_pillars (
  slug text primary key,
  title text not null,
  description text not null,
  image_url text not null,
  image_alt text not null,
  icon_key text not null,
  display_order smallint not null unique,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint founding_story_pillars_slug_check check (slug ~ '^[a-z0-9-]+$'),
  constraint founding_story_pillars_order_check check (display_order between 1 and 5),
  constraint founding_story_pillars_icon_check check (icon_key in ('leaf','heart','sparkles','compass','party-popper'))
);

alter table public.founding_story_regions enable row level security;
alter table public.founding_story_pillars enable row level security;

revoke all on public.founding_story_regions from public, anon, authenticated;
revoke all on public.founding_story_pillars from public, anon, authenticated;
grant select on public.founding_story_regions to anon, authenticated;
grant select on public.founding_story_pillars to anon, authenticated;

drop policy if exists "Published founding regions are publicly readable" on public.founding_story_regions;
create policy "Published founding regions are publicly readable"
  on public.founding_story_regions for select to anon, authenticated
  using (is_published = true);

drop policy if exists "Published founding pillars are publicly readable" on public.founding_story_pillars;
create policy "Published founding pillars are publicly readable"
  on public.founding_story_pillars for select to anon, authenticated
  using (is_published = true);

insert into public.founding_story_regions
  (slug,title,subheading,description,image_url,image_alt,display_order,is_published)
values
('north','Northern Africa','Mediterranean shores, the Sahara and historic cities','Civilisations, desert worlds, architecture, ancient knowledge, coastal cities, food, craftsmanship and contemporary creativity.','https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1400&q=85','Historic North African architecture and desert landscape',1,true),
('west','Western Africa','Atlantic coast, Sahel and vibrant urban centres','Music, fashion, festivals, storytelling, creative industries, craftsmanship, food and extraordinary urban energy.','https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=85','West African cultural music and celebration',2,true),
('central','Central Africa','The Congo Basin, great rivers and forest worlds','The Congo Basin, rivers, forests, biodiversity, powerful cultural expressions, artistic creativity and human ingenuity.','https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=85','Dense tropical rainforest canopy',3,true),
('east','Eastern Africa','The Great Lakes, Horn and Indian Ocean region','The Great Migration, highlands, lakes, coastlines, wildlife, cultural heritage, emerging cities and innovation.','https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1400&q=85','East African savannah and wildlife landscape',4,true),
('south','Southern Africa','From the Zambezi to the Cape and the southern oceans','Dramatic landscapes, waterfalls, deserts, coastlines, wildlife, architecture, music, sport and creative excellence.','https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1400&q=85','Southern African mountain and coastal landscape',5,true)
on conflict (slug) do update set
 title=excluded.title, subheading=excluded.subheading, description=excluded.description,
 image_url=excluded.image_url, image_alt=excluded.image_alt, display_order=excluded.display_order,
 is_published=excluded.is_published, updated_at=now();

insert into public.founding_story_pillars
  (slug,title,description,image_url,image_alt,icon_key,display_order,is_published)
values
('living-planet','THE LIVING PLANET','Nature, wildlife, ecosystems, oceans, forests, rivers and extraordinary landscapes.','https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85','African wildlife and open savannah landscape','leaf',1,true),
('people-civilisations','PEOPLE & CIVILISATIONS','Heritage, languages, knowledge, food, music, culture, identity and human expression.','https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85','People celebrating music and culture together','heart',2,true),
('human-excellence-innovation','HUMAN EXCELLENCE & INNOVATION','Science, technology, entrepreneurship, education, design, industry and achievement.','https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85','People collaborating on ideas and innovation','sparkles',3,true),
('discovery-experience','DISCOVERY & EXPERIENCE','Destinations, journeys, cities, communities, hospitality and remarkable experiences.','https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=900&q=85','Aerial view of a destination and landscape','compass',4,true),
('global-spectacle','GLOBAL SPECTACLE','Festivals, gatherings, sport, performance, storytelling and shared global moments.','https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85','A large live gathering and performance','party-popper',5,true)
on conflict (slug) do update set
 title=excluded.title, description=excluded.description, image_url=excluded.image_url,
 image_alt=excluded.image_alt, icon_key=excluded.icon_key, display_order=excluded.display_order,
 is_published=excluded.is_published, updated_at=now();