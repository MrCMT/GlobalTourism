create table if not exists public.africa_spectacle_host_cycles (
  id uuid primary key default gen_random_uuid(),
  cycle_year integer not null check (cycle_year between 2027 and 2200),
  edition_number smallint not null check (edition_number between 1 and 2),
  country_code char(2) not null check (country_code ~ '^[A-Z]{2}$'),
  country_name text not null check (char_length(btrim(country_name)) between 2 and 100),
  proposed_month smallint not null check (proposed_month between 1 and 12),
  start_date date,
  end_date date,
  status text not null default 'proposed'
    check (status in ('inaugural','proposed','in_engagement','confirmed','preparing','live','completed','deferred','cancelled')),
  summary text not null,
  hero_image_url text,
  hero_image_alt text,
  image_source text,
  image_rights_note text,
  is_public boolean not null default false,
  display_order smallint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint africa_spectacle_host_cycles_dates_check
    check (start_date is null or end_date is null or end_date >= start_date),
  constraint africa_spectacle_host_cycles_year_edition_unique
    unique (cycle_year, edition_number)
);

create table if not exists public.country_story_collections (
  id uuid primary key default gen_random_uuid(),
  host_cycle_id uuid references public.africa_spectacle_host_cycles(id) on delete set null,
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  country_code char(2) not null check (country_code ~ '^[A-Z]{2}$'),
  country_name text not null check (char_length(btrim(country_name)) between 2 and 100),
  title text not null,
  introduction text not null,
  spotlight_duration_minutes smallint not null default 15 check (spotlight_duration_minutes = 15),
  status text not null default 'planned'
    check (status in ('planned','in_production','published','archived')),
  hero_image_url text,
  hero_image_alt text,
  is_published boolean not null default false,
  display_order smallint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.country_story_episodes (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid not null references public.country_story_collections(id) on delete cascade,
  slug text not null check (slug ~ '^[a-z0-9-]+$'),
  content_type text not null
    check (content_type in ('15_minute_spotlight','documentary_deep_dive','regional_exploration','people_and_civilisations','living_planet','culture_and_heritage','innovation_and_enterprise','destination_journey','legacy_story')),
  title text not null,
  summary text not null,
  description text,
  video_url text,
  thumbnail_url text,
  duration_seconds integer check (duration_seconds is null or duration_seconds > 0),
  source_name text,
  source_url text,
  rights_note text,
  status text not null default 'draft'
    check (status in ('draft','in_production','editorial_review','published','archived')),
  is_featured boolean not null default false,
  display_order smallint not null default 0,
  scheduled_for timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint country_story_episodes_collection_slug_unique unique (collection_id, slug)
);

create index if not exists africa_spectacle_host_cycles_public_order_idx on public.africa_spectacle_host_cycles (is_public, cycle_year, edition_number);
create index if not exists country_story_collections_public_order_idx on public.country_story_collections (is_published, display_order);
create index if not exists country_story_episodes_collection_status_order_idx on public.country_story_episodes (collection_id, status, display_order);

alter table public.africa_spectacle_host_cycles enable row level security;
alter table public.country_story_collections enable row level security;
alter table public.country_story_episodes enable row level security;

revoke all on public.africa_spectacle_host_cycles from public, anon, authenticated;
revoke all on public.country_story_collections from public, anon, authenticated;
revoke all on public.country_story_episodes from public, anon, authenticated;
grant select on public.africa_spectacle_host_cycles to anon, authenticated;
grant select on public.country_story_collections to anon, authenticated;
grant select on public.country_story_episodes to anon, authenticated;
grant insert, update, delete on public.africa_spectacle_host_cycles to authenticated;
grant insert, update, delete on public.country_story_collections to authenticated;
grant insert, update, delete on public.country_story_episodes to authenticated;

create policy "public host cycle proposals and editions are readable"
on public.africa_spectacle_host_cycles for select to anon, authenticated
using (is_public = true or (select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));
create policy "platform stewards manage host cycles"
on public.africa_spectacle_host_cycles for all to authenticated
using ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)))
with check ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));

create policy "published country story collections are readable"
on public.country_story_collections for select to anon, authenticated
using ((is_published = true and status = 'published') or (select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));
create policy "platform stewards manage country story collections"
on public.country_story_collections for all to authenticated
using ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)))
with check ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));

create policy "published country story episodes are readable"
on public.country_story_episodes for select to anon, authenticated
using (
  (status = 'published' and exists (
    select 1 from public.country_story_collections c
    where c.id = collection_id and c.is_published = true and c.status = 'published'
  ))
  or (select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid))
);
create policy "platform stewards manage country story episodes"
on public.country_story_episodes for all to authenticated
using ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)))
with check ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));

insert into public.africa_spectacle_host_cycles
(cycle_year, edition_number, country_code, country_name, proposed_month, start_date, end_date, status, summary, hero_image_url, hero_image_alt, image_source, image_rights_note, is_public, display_order)
values
(2027,1,'KE','Kenya',7,date '2027-07-23',date '2027-07-25','inaugural','The founding chapter of AFRICA SPECTACLE. The Great Migration is the central natural story, within the shared Serengeti–Mara ecosystem, alongside Kenya’s wider natural, cultural and human wonders.','https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=85','African savannah and wildlife landscape in Kenya','Unsplash','Illustrative image; verify photo-specific rights and source details before campaign advertising.',true,1),
(2028,1,'ZA','South Africa',7,null,null,'proposed','Proposed July 2028 host concept: South Africa’s coastlines, landscapes, cities, cultures, creative industries and human achievement.','https://images.pexels.com/photos/4752433/pexels-photo-4752433.jpeg?auto=compress&cs=tinysrgb&w=1800','Aerial view of Cape Town coastline with Table Mountain in the background','Pexels · Wade Whitear','Reference image for concept development. Confirm source page, licence conditions and final campaign permissions before publication.',true,2),
(2028,2,'GH','Ghana',12,null,null,'proposed','Proposed December 2028 host concept: Ghana’s history, music, festivals, design, craftsmanship, food, enterprise and contemporary creative energy.','https://images.unsplash.com/photo-1660675134044-6f1990caba94?auto=format&fit=crop&w=1800&q=85','Ghanaian cultural celebration with dancers wearing colourful kente cloth and traditional beads','Unsplash','Reference image for concept development. Verify photo-specific rights and source details before campaign advertising.',true,3)
on conflict (cycle_year, edition_number) do nothing;

insert into public.country_story_collections
(host_cycle_id,slug,country_code,country_name,title,introduction,spotlight_duration_minutes,status,hero_image_url,hero_image_alt,is_published,display_order)
select id,'kenya-2027-legacy','KE','Kenya','Kenya: The story continues','A permanent editorial collection exploring Kenya beyond the inaugural gathering: its regions, people, living planet, cultures, destinations, creativity and human achievement.',15,'planned',hero_image_url,hero_image_alt,false,1
from public.africa_spectacle_host_cycles where cycle_year=2027 and edition_number=1
on conflict (slug) do nothing;

insert into public.country_story_collections
(host_cycle_id,slug,country_code,country_name,title,introduction,spotlight_duration_minutes,status,hero_image_url,hero_image_alt,is_published,display_order)
select id,'south-africa-2028-legacy','ZA','South Africa','South Africa: A country in focus','A planned country-story collection for the proposed South Africa host chapter, subject to formal host-country agreement.',15,'planned',hero_image_url,hero_image_alt,false,2
from public.africa_spectacle_host_cycles where cycle_year=2028 and edition_number=1
on conflict (slug) do nothing;

insert into public.country_story_collections
(host_cycle_id,slug,country_code,country_name,title,introduction,spotlight_duration_minutes,status,hero_image_url,hero_image_alt,is_published,display_order)
select id,'ghana-2028-legacy','GH','Ghana','Ghana: A country in focus','A planned country-story collection for the proposed Ghana host chapter, subject to formal host-country agreement.',15,'planned',hero_image_url,hero_image_alt,false,3
from public.africa_spectacle_host_cycles where cycle_year=2028 and edition_number=2
on conflict (slug) do nothing;
