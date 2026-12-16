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
   if tg_op = 'DELETE' then v_campaign_id := old.campaign_id; else v_campaign_id := new.campaign_id; end if;
   select status, require_all_regions, minimum_candidates_per_region
   into v_campaign_status, v_require_all_regions, v_minimum
   from public.destination_vote_campaigns where id=v_campaign_id;
 end if;
 if v_campaign_status <> 'open' or not v_require_all_regions then
   if tg_op = 'DELETE' then return old; else return new; end if;
 end if;
 for v_region in select code,name from public.africa_regions order by display_order loop
   select count(*) into v_count from public.destination_vote_options o
   where o.campaign_id=v_campaign_id and o.region_code=v_region.code and o.is_public=true and o.is_active=true;
   if v_count < v_minimum then
     raise exception 'Regional balance requirement not met: % requires at least % active public candidates; currently %.',v_region.name,v_minimum,v_count using errcode='23514';
   end if;
 end loop;
 if tg_op = 'DELETE' then return old; else return new; end if;
end;
$$;
revoke all on function private.enforce_destination_vote_regional_balance() from public,anon,authenticated;
