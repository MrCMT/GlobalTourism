-- Invitation-only government-level national host bidding.
create table if not exists public.host_country_bid_authorizations (
 id uuid primary key default gen_random_uuid(),
 country_code char(2) not null check(country_code ~ '^[A-Z]{2}$'),
 representative_email text not null check(representative_email=lower(btrim(representative_email))),
 representative_name text not null, official_title text not null, institution_name text not null,
 institution_type text not null check(institution_type in ('ministry_foreign_affairs','ministry_tourism','office_president_prime_minister','national_tourism_authority','official_host_committee','other_government_ministry')),
 authorization_reference text not null, authorization_source_url text,
 status text not null default 'pending' check(status in ('pending','active','revoked')),
 approved_by uuid references public.profiles(id), approved_at timestamptz,
 revoked_by uuid references public.profiles(id), revoked_at timestamptz,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 unique(country_code,representative_email)
);
create table if not exists public.host_country_bids (
 id uuid primary key default gen_random_uuid(),
 country_code char(2) not null check(country_code ~ '^[A-Z]{2}$'),
 country_name text not null check(char_length(btrim(country_name)) between 2 and 100),
 proposed_host_city text not null, proposed_host_region text,
 proposed_edition_year integer not null check(proposed_edition_year between 2027 and 2200),
 proposed_edition_number smallint not null check(proposed_edition_number in (1,2)),
 proposed_start_date date not null, proposed_end_date date not null,
 bidding_institution text not null,
 institution_type text not null check(institution_type in ('ministry_foreign_affairs','ministry_tourism','office_president_prime_minister','national_tourism_authority','official_host_committee','other_government_ministry')),
 representative_name text not null, representative_title text not null, representative_email text not null,
 official_website text, official_contact_email text not null, official_contact_phone text,
 hosting_vision text not null, programme_proposal text not null, accommodation_capacity text not null,
 transport_infrastructure text not null, security_plan_summary text not null, conservation_plan_summary text not null,
 government_endorsement_summary text not null, supporting_evidence_url text,
 status text not null default 'submitted' check(status in ('submitted','under_review','clarification_requested','accepted_for_public_vote','selected_by_vote','confirmed_host','deferred','rejected','withdrawn')),
 host_cycle_id uuid references public.africa_spectacle_host_cycles(id),
 destination_vote_option_id uuid references public.destination_vote_options(id),
 submitted_by uuid not null references auth.users(id), reviewed_by uuid references public.profiles(id),
 reviewed_at timestamptz, decision_note text, created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(), check(proposed_end_date>=proposed_start_date),
 unique(country_code,proposed_edition_year,proposed_edition_number)
);
create table if not exists public.host_country_bid_documents (
 id uuid primary key default gen_random_uuid(), bid_id uuid not null references public.host_country_bids(id) on delete cascade,
 document_title text not null, document_type text not null check(document_type in ('government_endorsement','hosting_plan','security_plan','conservation_plan','infrastructure_evidence','other')),
 storage_path text not null, uploaded_by uuid not null references auth.users(id), created_at timestamptz not null default now()
);
create table if not exists public.host_country_bid_decisions (
 id uuid primary key default gen_random_uuid(), bid_id uuid not null references public.host_country_bids(id) on delete cascade,
 previous_status text, new_status text not null, decision_note text,
 decided_by uuid not null references auth.users(id), created_at timestamptz not null default now()
);
create index if not exists host_country_bids_status_year_idx on public.host_country_bids(status,proposed_edition_year);
create index if not exists host_country_bids_country_idx on public.host_country_bids(country_code,proposed_edition_year);
create index if not exists host_bid_authorizations_email_idx on public.host_country_bid_authorizations(lower(representative_email));
alter table public.host_country_bid_authorizations enable row level security;
alter table public.host_country_bids enable row level security;
alter table public.host_country_bid_documents enable row level security;
alter table public.host_country_bid_decisions enable row level security;
create policy "host bid authorizations visible to platform admins" on public.host_country_bid_authorizations for select to authenticated using((select private.has_role(array['super_admin','platform_steward'],null,null)));
create policy "host bid authorizations manageable by platform admins" on public.host_country_bid_authorizations for all to authenticated using((select private.has_role(array['super_admin','platform_steward'],null,null))) with check((select private.has_role(array['super_admin','platform_steward'],null,null)));
create policy "authorized national representatives can submit bids" on public.host_country_bids for insert to authenticated with check(submitted_by=(select auth.uid()) and exists(select 1 from public.host_country_bid_authorizations a where a.country_code=host_country_bids.country_code and a.representative_email=lower((select auth.jwt())->>'email') and a.status='active') and not exists(select 1 from public.africa_spectacle_host_cycles h where h.country_code=host_country_bids.country_code and h.status in ('inaugural','live','completed')));
create policy "national representatives can read own bids" on public.host_country_bids for select to authenticated using(submitted_by=(select auth.uid()) or (select private.has_role(array['super_admin','platform_steward'],null,null)));
create policy "platform admins can update bids" on public.host_country_bids for update to authenticated using((select private.has_role(array['super_admin','platform_steward'],null,null))) with check((select private.has_role(array['super_admin','platform_steward'],null,null)));
create policy "platform admins can delete bids" on public.host_country_bids for delete to authenticated using((select private.has_role(array['super_admin'],null,null)));
create policy "bid applicants can add their documents" on public.host_country_bid_documents for insert to authenticated with check(uploaded_by=(select auth.uid()) and exists(select 1 from public.host_country_bids b where b.id=bid_id and b.submitted_by=(select auth.uid())));
create policy "bid applicants and admins can read documents" on public.host_country_bid_documents for select to authenticated using(exists(select 1 from public.host_country_bids b where b.id=bid_id and b.submitted_by=(select auth.uid())) or (select private.has_role(array['super_admin','platform_steward'],null,null)));
create policy "platform admins manage bid documents" on public.host_country_bid_documents for all to authenticated using((select private.has_role(array['super_admin','platform_steward'],null,null))) with check((select private.has_role(array['super_admin','platform_steward'],null,null)));
create policy "bid applicants and admins read decisions" on public.host_country_bid_decisions for select to authenticated using(exists(select 1 from public.host_country_bids b where b.id=bid_id and b.submitted_by=(select auth.uid())) or (select private.has_role(array['super_admin','platform_steward'],null,null)));
create policy "platform admins record bid decisions" on public.host_country_bid_decisions for insert to authenticated with check(decided_by=(select auth.uid()) and (select private.has_role(array['super_admin','platform_steward'],null,null)));
grant select,insert,update,delete on public.host_country_bid_authorizations to authenticated;
grant select,insert,update,delete on public.host_country_bids to authenticated;
grant select,insert,update,delete on public.host_country_bid_documents to authenticated;
grant select,insert on public.host_country_bid_decisions to authenticated;
