-- AFRICA SPECTACLE — canonical country foundation
-- Adds one global country identity register; the public Africa index filters is_african=true.
-- Existing country-code fields are preserved and linked through validated foreign keys.
-- No existing rows are rewritten or deleted.

begin;

create table public.countries (
  code char(2) primary key,
  name text not null,
  slug text not null unique,
  region_code text null references public.africa_regions(code) on update cascade on delete restrict,
  is_african boolean not null default false,
  is_active boolean not null default true,
  display_order smallint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint countries_code_format_check check (code = upper(code) and code ~ '^[A-Z]{2}$'),
  constraint countries_slug_format_check check (slug = lower(slug) and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint countries_region_classification_check check (
    (is_african = true and region_code is not null)
    or (is_african = false and region_code is null)
  )
);

create index countries_african_region_order_idx
  on public.countries (is_african, region_code, display_order)
  where is_active = true;

create table public.country_profiles (
  country_code char(2) primary key references public.countries(code) on update cascade on delete restrict,
  title text,
  tagline text,
  introduction text,
  hero_image_url text,
  hero_image_alt text,
  publication_status text not null default 'draft'
    check (publication_status in ('draft','in_review','published','archived')),
  verified_at timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint country_profiles_publish_timestamp_check
    check (publication_status <> 'published' or published_at is not null)
);

create table public.country_profile_sections (
  id uuid primary key default gen_random_uuid(),
  country_code char(2) not null references public.countries(code) on update cascade on delete restrict,
  section_key text not null,
  title text not null,
  summary text,
  content jsonb not null default '{}'::jsonb,
  display_order smallint not null default 0,
  publication_status text not null default 'draft'
    check (publication_status in ('draft','in_review','published','archived')),
  verified_at timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint country_profile_sections_key_check
    check (section_key = lower(section_key) and section_key ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint country_profile_sections_publish_timestamp_check
    check (publication_status <> 'published' or published_at is not null),
  constraint country_profile_sections_country_key_unique unique (country_code, section_key)
);

create index country_profile_sections_public_order_idx
  on public.country_profile_sections (country_code, display_order)
  where publication_status = 'published';

insert into public.countries (code, name, slug, region_code, is_african, is_active, display_order)
values
  ('DZ', 'Algeria', 'algeria', 'north', true, true, 1),
  ('EG', 'Egypt', 'egypt', 'north', true, true, 2),
  ('LY', 'Libya', 'libya', 'north', true, true, 3),
  ('MR', 'Mauritania', 'mauritania', 'north', true, true, 4),
  ('MA', 'Morocco', 'morocco', 'north', true, true, 5),
  ('SD', 'Sudan', 'sudan', 'north', true, true, 6),
  ('TN', 'Tunisia', 'tunisia', 'north', true, true, 7),
  ('BJ', 'Benin', 'benin', 'west', true, true, 8),
  ('BF', 'Burkina Faso', 'burkina-faso', 'west', true, true, 9),
  ('CV', 'Cabo Verde', 'cabo-verde', 'west', true, true, 10),
  ('CI', 'Côte d’Ivoire', 'cote-d-ivoire', 'west', true, true, 11),
  ('GM', 'The Gambia', 'the-gambia', 'west', true, true, 12),
  ('GH', 'Ghana', 'ghana', 'west', true, true, 13),
  ('GN', 'Guinea', 'guinea', 'west', true, true, 14),
  ('GW', 'Guinea-Bissau', 'guinea-bissau', 'west', true, true, 15),
  ('LR', 'Liberia', 'liberia', 'west', true, true, 16),
  ('ML', 'Mali', 'mali', 'west', true, true, 17),
  ('NE', 'Niger', 'niger', 'west', true, true, 18),
  ('NG', 'Nigeria', 'nigeria', 'west', true, true, 19),
  ('SN', 'Senegal', 'senegal', 'west', true, true, 20),
  ('SL', 'Sierra Leone', 'sierra-leone', 'west', true, true, 21),
  ('TG', 'Togo', 'togo', 'west', true, true, 22),
  ('AO', 'Angola', 'angola', 'central', true, true, 23),
  ('CM', 'Cameroon', 'cameroon', 'central', true, true, 24),
  ('CF', 'Central African Republic', 'central-african-republic', 'central', true, true, 25),
  ('TD', 'Chad', 'chad', 'central', true, true, 26),
  ('CG', 'Republic of the Congo', 'republic-of-the-congo', 'central', true, true, 27),
  ('CD', 'Democratic Republic of the Congo', 'democratic-republic-of-the-congo', 'central', true, true, 28),
  ('GQ', 'Equatorial Guinea', 'equatorial-guinea', 'central', true, true, 29),
  ('GA', 'Gabon', 'gabon', 'central', true, true, 30),
  ('ST', 'São Tomé and Príncipe', 'sao-tome-and-principe', 'central', true, true, 31),
  ('BI', 'Burundi', 'burundi', 'east', true, true, 32),
  ('KM', 'Comoros', 'comoros', 'east', true, true, 33),
  ('DJ', 'Djibouti', 'djibouti', 'east', true, true, 34),
  ('ER', 'Eritrea', 'eritrea', 'east', true, true, 35),
  ('ET', 'Ethiopia', 'ethiopia', 'east', true, true, 36),
  ('KE', 'Kenya', 'kenya', 'east', true, true, 37),
  ('MG', 'Madagascar', 'madagascar', 'east', true, true, 38),
  ('MW', 'Malawi', 'malawi', 'east', true, true, 39),
  ('MU', 'Mauritius', 'mauritius', 'east', true, true, 40),
  ('MZ', 'Mozambique', 'mozambique', 'east', true, true, 41),
  ('RW', 'Rwanda', 'rwanda', 'east', true, true, 42),
  ('SC', 'Seychelles', 'seychelles', 'east', true, true, 43),
  ('SO', 'Somalia', 'somalia', 'east', true, true, 44),
  ('SS', 'South Sudan', 'south-sudan', 'east', true, true, 45),
  ('TZ', 'Tanzania', 'tanzania', 'east', true, true, 46),
  ('UG', 'Uganda', 'uganda', 'east', true, true, 47),
  ('ZM', 'Zambia', 'zambia', 'east', true, true, 48),
  ('ZW', 'Zimbabwe', 'zimbabwe', 'east', true, true, 49),
  ('BW', 'Botswana', 'botswana', 'southern', true, true, 50),
  ('SZ', 'Eswatini', 'eswatini', 'southern', true, true, 51),
  ('LS', 'Lesotho', 'lesotho', 'southern', true, true, 52),
  ('NA', 'Namibia', 'namibia', 'southern', true, true, 53),
  ('ZA', 'South Africa', 'south-africa', 'southern', true, true, 54),
  ('DE', 'Germany', 'germany', null, false, true, 1000),
  ('FR', 'France', 'france', null, false, true, 1001),
  ('GB', 'United Kingdom', 'united-kingdom', null, false, true, 1002),
  ('QA', 'Qatar', 'qatar', null, false, true, 1003),
  ('US', 'United States', 'united-states', null, false, true, 1004)
on conflict (code) do update set
  name = excluded.name,
  slug = excluded.slug,
  region_code = excluded.region_code,
  is_african = excluded.is_african,
  is_active = excluded.is_active,
  display_order = excluded.display_order,
  updated_at = now();

-- Create a profile-management record for each African country.
-- Draft profiles remain invisible to public readers until reviewed and published.
insert into public.country_profiles (country_code, publication_status)
select code, 'draft'
from public.countries
where is_african = true
on conflict (country_code) do nothing;

-- Add referential integrity to every existing country_code field.
-- NOT VALID avoids an immediate table scan during constraint creation; all constraints
-- are validated below after the complete master set has been seeded.
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'africa_spectacle_host_cycles_country_code_countries_fkey') then
    alter table public.africa_spectacle_host_cycles add constraint africa_spectacle_host_cycles_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'country_story_collections_country_code_countries_fkey') then
    alter table public.country_story_collections add constraint country_story_collections_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'destination_vote_options_country_code_countries_fkey') then
    alter table public.destination_vote_options add constraint destination_vote_options_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'ecosystem_regions_country_code_countries_fkey') then
    alter table public.ecosystem_regions add constraint ecosystem_regions_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'global_campaign_activations_country_code_countries_fkey') then
    alter table public.global_campaign_activations add constraint global_campaign_activations_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'host_country_bid_authorizations_country_code_countries_fkey') then
    alter table public.host_country_bid_authorizations add constraint host_country_bid_authorizations_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'host_country_bids_country_code_countries_fkey') then
    alter table public.host_country_bids add constraint host_country_bids_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'migration_experience_guides_country_code_countries_fkey') then
    alter table public.migration_experience_guides add constraint migration_experience_guides_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'migration_habitat_nodes_country_code_countries_fkey') then
    alter table public.migration_habitat_nodes add constraint migration_habitat_nodes_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'organisations_country_code_countries_fkey') then
    alter table public.organisations add constraint organisations_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'profiles_country_code_countries_fkey') then
    alter table public.profiles add constraint profiles_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'public_intake_applications_country_code_countries_fkey') then
    alter table public.public_intake_applications add constraint public_intake_applications_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'registration_participants_country_code_countries_fkey') then
    alter table public.registration_participants add constraint registration_participants_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'registrations_country_code_countries_fkey') then
    alter table public.registrations add constraint registrations_country_code_countries_fkey
      foreign key (country_code) references public.countries(code) on update cascade on delete restrict not valid;
  end if;
end $$;

alter table public.africa_spectacle_host_cycles validate constraint africa_spectacle_host_cycles_country_code_countries_fkey;
alter table public.country_story_collections validate constraint country_story_collections_country_code_countries_fkey;
alter table public.destination_vote_options validate constraint destination_vote_options_country_code_countries_fkey;
alter table public.ecosystem_regions validate constraint ecosystem_regions_country_code_countries_fkey;
alter table public.global_campaign_activations validate constraint global_campaign_activations_country_code_countries_fkey;
alter table public.host_country_bid_authorizations validate constraint host_country_bid_authorizations_country_code_countries_fkey;
alter table public.host_country_bids validate constraint host_country_bids_country_code_countries_fkey;
alter table public.migration_experience_guides validate constraint migration_experience_guides_country_code_countries_fkey;
alter table public.migration_habitat_nodes validate constraint migration_habitat_nodes_country_code_countries_fkey;
alter table public.organisations validate constraint organisations_country_code_countries_fkey;
alter table public.profiles validate constraint profiles_country_code_countries_fkey;
alter table public.public_intake_applications validate constraint public_intake_applications_country_code_countries_fkey;
alter table public.registration_participants validate constraint registration_participants_country_code_countries_fkey;
alter table public.registrations validate constraint registrations_country_code_countries_fkey;

alter table public.countries enable row level security;
alter table public.country_profiles enable row level security;
alter table public.country_profile_sections enable row level security;

create policy "Active country identities are publicly readable"
  on public.countries for select to anon, authenticated
  using (is_active = true);

create policy "Published country profiles are publicly readable"
  on public.country_profiles for select to anon, authenticated
  using (
    publication_status = 'published'
    and exists (
      select 1 from public.countries c
      where c.code = country_profiles.country_code and c.is_active = true
    )
  );

create policy "Published country profile sections are publicly readable"
  on public.country_profile_sections for select to anon, authenticated
  using (
    publication_status = 'published'
    and exists (
      select 1 from public.countries c
      where c.code = country_profile_sections.country_code and c.is_active = true
    )
  );

-- Explicit Data API exposure. RLS still limits the rows visible to browser roles.
grant select on public.countries to anon, authenticated;
grant select on public.country_profiles to anon, authenticated;
grant select on public.country_profile_sections to anon, authenticated;
grant all on public.countries to service_role;
grant all on public.country_profiles to service_role;
grant all on public.country_profile_sections to service_role;

commit;
