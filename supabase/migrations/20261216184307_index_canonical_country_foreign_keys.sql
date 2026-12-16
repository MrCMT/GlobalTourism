-- Supporting indexes for the canonical country foreign keys.
-- These indexes keep country joins and parent-row updates/deletes efficient.

create index if not exists africa_spectacle_host_cycles_country_code_idx
  on public.africa_spectacle_host_cycles (country_code);
create index if not exists countries_region_code_idx
  on public.countries (region_code);
create index if not exists country_story_collections_country_code_idx
  on public.country_story_collections (country_code);
create index if not exists destination_vote_options_country_code_idx
  on public.destination_vote_options (country_code);
create index if not exists ecosystem_regions_country_code_idx
  on public.ecosystem_regions (country_code);
create index if not exists migration_experience_guides_country_code_idx
  on public.migration_experience_guides (country_code);
create index if not exists organisations_country_code_idx
  on public.organisations (country_code);
create index if not exists profiles_country_code_idx
  on public.profiles (country_code);
create index if not exists public_intake_applications_country_code_idx
  on public.public_intake_applications (country_code);
create index if not exists registration_participants_country_code_idx
  on public.registration_participants (country_code);
create index if not exists registrations_country_code_idx
  on public.registrations (country_code);
