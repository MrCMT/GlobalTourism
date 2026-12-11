alter table public.destination_vote_campaigns
 add column require_all_regions boolean not null default true,
 add column minimum_candidates_per_region smallint not null default 2 check (minimum_candidates_per_region between 1 and 20);

create or replace function private.enforce_destination_vote_regional_balance()
returns trigger
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
declare
 v_campaign_id uuid;
 v_campaign_status text;
 v_require_all_regions boolean;
 v_minimum smallint;
 v_region record;
 v_count integer;
begin
 if tg_table_name = 'destination_vote_campaigns' then
   v_campaign_id := new.id;
   v_campaign_status := new.status;
   v_require_all_regions := new.require_all_regions;
   v_minimum := new.minimum_candidates_per_region;
 else
   v_campaign_id := coalesce(new.campaign_id, old.campaign_id);
   select status, require_all_regions, minimum_candidates_per_region
     into v_campaign_status, v_require_all_regions, v_minimum
   from public.destination_vote_campaigns where id=v_campaign_id;
 end if;
 if v_campaign_status <> 'open' or not v_require_all_regions then
   return coalesce(new,old);
 end if;
 for v_region in select code,name from public.africa_regions order by display_order loop
   select count(*) into v_count from public.destination_vote_options o
   where o.campaign_id=v_campaign_id and o.region_code=v_region.code
     and o.is_public=true and o.is_active=true;
   if v_count < v_minimum then
     raise exception 'Regional balance requirement not met: % requires at least % active public candidates; currently %.', v_region.name, v_minimum, v_count
       using errcode='23514';
   end if;
 end loop;
 return coalesce(new,old);
end;
$$;
revoke all on function private.enforce_destination_vote_regional_balance() from public, anon, authenticated;

drop trigger if exists destination_vote_campaign_regional_balance on public.destination_vote_campaigns;
create trigger destination_vote_campaign_regional_balance
before insert or update of status, require_all_regions, minimum_candidates_per_region
on public.destination_vote_campaigns
for each row execute function private.enforce_destination_vote_regional_balance();

drop trigger if exists destination_vote_option_regional_balance on public.destination_vote_options;
create trigger destination_vote_option_regional_balance
after insert or update of region_code, is_public, is_active, campaign_id or delete
on public.destination_vote_options
for each row execute function private.enforce_destination_vote_regional_balance();

comment on column public.destination_vote_campaigns.require_all_regions is 'When enabled, campaign opening requires the configured minimum number of active public candidates in every configured African region.';
comment on column public.destination_vote_campaigns.minimum_candidates_per_region is 'Minimum active public candidates required in each African region before voting may open.';
