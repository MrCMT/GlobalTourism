-- Verify email and exact institutional designation; make bid decisions atomic.
drop policy if exists "authorized national representatives can submit bids" on public.host_country_bids;
create policy "authorized national representatives can submit bids" on public.host_country_bids for insert to authenticated with check(
 submitted_by=(select auth.uid()) and (select private.is_verified_destination_voter()) and exists(
  select 1 from public.host_country_bid_authorizations a
  where a.country_code=host_country_bids.country_code
   and a.representative_email=lower((select auth.jwt())->>'email')
   and a.representative_name=host_country_bids.representative_name
   and a.official_title=host_country_bids.representative_title
   and a.institution_name=host_country_bids.bidding_institution
   and a.institution_type=host_country_bids.institution_type and a.status='active'
 ) and not exists(select 1 from public.africa_spectacle_host_cycles h where h.country_code=host_country_bids.country_code and h.status in ('inaugural','confirmed','preparing','live','completed'))
);
create or replace function private.country_has_hosted(p_country_code char(2))
returns boolean language sql stable security definer set search_path=''
as $$ select exists(select 1 from public.africa_spectacle_host_cycles h where h.country_code=p_country_code and h.status in ('inaugural','confirmed','preparing','live','completed')); $$;
create or replace function private.publish_accepted_host_bid()
returns trigger language plpgsql security definer set search_path=''
as $$
declare v_host_cycle_id uuid; v_option_id uuid; v_campaign_id uuid; v_region_code text; v_region_name text; v_campaign_slug text;
begin
 if new.status='accepted_for_public_vote' and (tg_op='INSERT' or old.status is distinct from new.status) then
  if private.country_has_hosted(new.country_code) then raise exception 'A country already selected as a host or already hosted cannot enter a new destination vote.'; end if;
  if nullif(btrim(new.supporting_evidence_url),'') is null then raise exception 'An official government endorsement or authoritative evidence URL is required before accepting a national bid.'; end if;
  v_region_code:=case
   when new.country_code in ('DZ','EG','LY','MA','SD','TN') then 'north'
   when new.country_code in ('BJ','BF','CV','CI','GM','GH','GN','GW','LR','ML','MR','NE','NG','SN','SL','TG') then 'west'
   when new.country_code in ('BI','CM','CF','TD','CG','CD','GQ','GA','ST','AO') then 'central'
   when new.country_code in ('KM','DJ','ER','ET','KE','MG','MW','MU','MZ','RW','SC','SO','SS','TZ','UG','ZM','ZW') then 'east'
   else 'southern' end;
  select r.code,r.name into v_region_code,v_region_name from public.africa_regions r where lower(r.code)=v_region_code limit 1;
  insert into public.africa_spectacle_host_cycles(cycle_year,edition_number,country_code,country_name,proposed_month,start_date,end_date,status,summary,is_public,display_order)
  values(new.proposed_edition_year,new.proposed_edition_number,new.country_code,new.country_name,extract(month from new.proposed_start_date)::smallint,new.proposed_start_date,new.proposed_end_date,'proposed','Official national hosting proposal accepted for public destination consideration. Proposed host: '||new.proposed_host_city||'.',true,100)
  on conflict(cycle_year,edition_number) do update set country_code=excluded.country_code,country_name=excluded.country_name,proposed_month=excluded.proposed_month,start_date=excluded.start_date,end_date=excluded.end_date,summary=excluded.summary,is_public=true,updated_at=now()
  where public.africa_spectacle_host_cycles.country_code=excluded.country_code returning id into v_host_cycle_id;
  if v_host_cycle_id is null then raise exception 'The proposed edition slot is already assigned to another country. Review the edition calendar before accepting this bid.'; end if;
  v_campaign_slug:='next-africa-destination-'||new.proposed_edition_year::text;
  insert into public.destination_vote_campaigns(slug,title,subtitle,introduction,edition_year,status,is_public,results_public,require_all_regions,minimum_candidates_per_region)
  values(v_campaign_slug,'The World Chooses · '||new.proposed_edition_year::text,'Choose the next AFRICA SPECTACLE destination','Explore official national hosting bids and help shape the next African chapter of AFRICA SPECTACLE.',new.proposed_edition_year,'draft',true,false,true,2)
  on conflict(slug) do nothing;
  select id into v_campaign_id from public.destination_vote_campaigns where slug=v_campaign_slug limit 1;
  insert into public.destination_vote_options(campaign_id,country_code,country_name,destination_name,region_name,description,region_code,candidate_status,host_interest_status,local_consent_status,readiness_status,selection_rationale,source_name,source_url,evidence_summary,is_active,is_public,display_order)
  values(v_campaign_id,new.country_code,new.country_name,new.proposed_host_city,coalesce(v_region_name,'Africa'),'Official national hosting bid accepted for public destination consideration. Proposed dates: '||to_char(new.proposed_start_date,'DD Mon YYYY')||' – '||to_char(new.proposed_end_date,'DD Mon YYYY')||'.',v_region_code,'approved','expressed_interest','not_assessed','assessment_pending','Accepted national-level bid; final host award remains subject to the public vote and formal due diligence.','Official national bid documentation',new.supporting_evidence_url,new.government_endorsement_summary,true,true,100)
  on conflict(campaign_id,country_code,destination_name) do update set is_active=true,is_public=true,candidate_status='approved',source_name=excluded.source_name,source_url=excluded.source_url,evidence_summary=excluded.evidence_summary,updated_at=now()
  returning id into v_option_id;
  insert into public.destination_vote_evidence(option_id,source_type,publisher,source_title,source_url,evidence_note,is_primary)
  values(v_option_id,'government','National bidding institution','Official national hosting bid and endorsement',new.supporting_evidence_url,new.government_endorsement_summary,true)
  on conflict(option_id,source_url) do nothing;
  new.host_cycle_id:=v_host_cycle_id; new.destination_vote_option_id:=v_option_id; new.reviewed_at:=coalesce(new.reviewed_at,now());
 end if; return new;
end; $$;
create or replace function private.prevent_previous_host_destination_candidates()
returns trigger language plpgsql security definer set search_path=''
as $$ begin if new.is_public and new.is_active and private.country_has_hosted(new.country_code) then raise exception 'This country has already been selected as a host or has hosted AFRICA SPECTACLE and is excluded from future destination votes.'; end if; return new; end; $$;
create or replace function public.decide_host_country_bid(p_bid_id uuid,p_new_status text,p_note text default null)
returns uuid language plpgsql security definer set search_path=''
as $$
declare v_previous_status text; v_actor uuid:=auth.uid();
begin
 if v_actor is null or not private.has_role(array['super_admin','platform_steward'],null,null) then raise exception 'Only authorised AFRICA SPECTACLE platform administrators may decide national host bids.'; end if;
 if p_new_status not in ('under_review','clarification_requested','accepted_for_public_vote','deferred','rejected','withdrawn') then raise exception 'Unsupported host bid decision status.'; end if;
 select status into v_previous_status from public.host_country_bids where id=p_bid_id for update;
 if v_previous_status is null then raise exception 'Host bid not found.'; end if;
 update public.host_country_bids set status=p_new_status,decision_note=p_note,reviewed_by=v_actor,reviewed_at=now(),updated_at=now() where id=p_bid_id;
 insert into public.host_country_bid_decisions(bid_id,previous_status,new_status,decision_note,decided_by) values(p_bid_id,v_previous_status,p_new_status,p_note,v_actor);
 return p_bid_id;
end; $$;
revoke all on function public.decide_host_country_bid(uuid,text,text) from public,anon;
grant execute on function public.decide_host_country_bid(uuid,text,text) to authenticated;
