create table public.destination_vote_campaigns (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null,
  subtitle text not null,
  introduction text not null,
  edition_year integer not null check (edition_year between 2027 and 2200),
  status text not null default 'draft' check (status in ('draft','scheduled','open','closed','results_published','archived')),
  starts_at timestamptz,
  ends_at timestamptz,
  is_public boolean not null default false,
  results_public boolean not null default false,
  rules_text text not null default 'One verified email account may cast one vote in this campaign. The public vote is advisory and does not create a host agreement or guarantee an edition.',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint destination_vote_campaign_dates_check check (starts_at is null or ends_at is null or starts_at < ends_at),
  constraint destination_vote_campaign_results_check check (not results_public or status in ('closed','results_published','archived'))
);
create table public.destination_vote_options (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.destination_vote_campaigns(id) on delete restrict,
  country_code char(2) not null check (country_code ~ '^[A-Z]{2}$'),
  country_name text not null check (char_length(btrim(country_name)) between 2 and 100),
  destination_name text not null check (char_length(btrim(destination_name)) between 2 and 140),
  region_name text,
  description text not null,
  image_url text,
  image_alt text,
  source_name text,
  source_url text,
  rights_note text,
  vote_count bigint not null default 0 check (vote_count >= 0),
  display_order smallint not null default 0,
  is_active boolean not null default true,
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (campaign_id,country_code,destination_name)
);
create index destination_vote_options_campaign_idx on public.destination_vote_options(campaign_id,display_order);
create table public.destination_votes (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.destination_vote_campaigns(id) on delete restrict,
  option_id uuid not null references public.destination_vote_options(id) on delete restrict,
  user_id uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  unique (campaign_id,user_id)
);
create index destination_votes_option_idx on public.destination_votes(option_id);
alter table public.destination_vote_campaigns enable row level security;
alter table public.destination_vote_options enable row level security;
alter table public.destination_votes enable row level security;
grant select on public.destination_vote_campaigns to anon, authenticated;
grant select on public.destination_vote_options to anon, authenticated;
grant insert on public.destination_votes to authenticated;
revoke all on public.destination_votes from anon, authenticated;
create policy "public can read published destination vote campaign" on public.destination_vote_campaigns for select to anon, authenticated using (is_public = true);
create policy "platform stewards manage destination vote campaigns" on public.destination_vote_campaigns for all to authenticated using (private.has_role(ARRAY['super_admin','platform_steward']::text[],NULL::uuid,NULL::uuid)) with check (private.has_role(ARRAY['super_admin','platform_steward']::text[],NULL::uuid,NULL::uuid));
create policy "public can read active destination vote options" on public.destination_vote_options for select to anon, authenticated using (is_public = true and is_active = true and exists (select 1 from public.destination_vote_campaigns c where c.id = campaign_id and c.is_public = true));
create policy "platform stewards manage destination vote options" on public.destination_vote_options for all to authenticated using (private.has_role(ARRAY['super_admin','platform_steward']::text[],NULL::uuid,NULL::uuid)) with check (private.has_role(ARRAY['super_admin','platform_steward']::text[],NULL::uuid,NULL::uuid));
create policy "verified account holders may cast one destination vote" on public.destination_votes for insert to authenticated with check (user_id = (select auth.uid()) and coalesce(((select auth.jwt())->>'is_anonymous')::boolean,false) = false and exists (select 1 from public.destination_vote_campaigns c where c.id = campaign_id and c.status = 'open' and c.is_public = true and c.starts_at is not null and c.ends_at is not null and now() >= c.starts_at and now() < c.ends_at) and exists (select 1 from public.destination_vote_options o where o.id = option_id and o.campaign_id = campaign_id and o.is_active = true and o.is_public = true));
create or replace function public.increment_destination_vote_count() returns trigger language plpgsql security definer set search_path = pg_catalog, public as $$ begin update public.destination_vote_options set vote_count = vote_count + 1, updated_at = now() where id = new.option_id and campaign_id = new.campaign_id; if not found then raise exception 'Destination vote option is unavailable'; end if; return new; end; $$;
revoke all on function public.increment_destination_vote_count() from public, anon, authenticated;
create trigger destination_votes_increment_count after insert on public.destination_votes for each row execute function public.increment_destination_vote_count();
insert into public.destination_vote_campaigns (slug,title,subtitle,introduction,edition_year,status,is_public,results_public,rules_text) values ('next-africa-destination','THE WORLD CHOOSES','AFRICA DESTINATION VOTE','Which African destination should the world discover next through AFRICA SPECTACLE? Explore the candidate destinations, cast your vote and help shape the next chapter of our continental journey.',2028,'draft',true,false,'One verified email account may cast one vote in this campaign. The public vote is advisory and helps inform destination selection. It does not create a host agreement, confirm a host nation, guarantee an edition or replace local consultation, institutional approvals, safety, conservation and operational due diligence.') on conflict (slug) do nothing;
comment on table public.destination_vote_campaigns is 'Public destination voting campaigns managed by AFRICA SPECTACLE platform stewards.';
comment on table public.destination_vote_options is 'Editorially approved destination candidates. Public visibility is controlled independently from campaign visibility.';
comment on table public.destination_votes is 'Private one-vote-per-verified-account records. Individual voter identities are not publicly readable.';
comment on column public.destination_vote_options.vote_count is 'Denormalised public tally maintained by a restricted insert trigger; direct public writes are not granted.';