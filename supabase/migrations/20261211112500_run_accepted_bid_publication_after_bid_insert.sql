-- Accepted-bid publication runs AFTER the bid row exists, allowing the candidate
-- to carry a foreign key to its originating bid.
create or replace function private.publish_accepted_host_bid()
returns trigger language plpgsql security definer set search_path=''
as $$
declare v_host_cycle_id uuid; v_option_id uuid; v_campaign_id uuid; v_region_code text; v_region_name text; v_campaign_slug text;
begin
 if new.status='accepted_for_public_vote' and (tg_op='INSERT' or old.status is distinct from new.status) then
  if private.country_has_hosted(new.country_code) then raise exception 'A country already selected as a host or already hosted cannot enter a new destination vote.'; end if;
  if nullif(btrim(new.supporting_evidence_url),'') is null then raise exception 'An official government endorsement or authoritative evidence URL is required before accepting a national bid.'; end if;
  v_region_code:=case when new.country_code in ('DZ','EG','LY','MA','SD','TN') then 'north'
   when new.country_code in ('BJ','BF','CV','CI','GM','GH','GN','GW','LR','ML','MR','NE','NG','SN','SL','TG') then 'west'
   when new.country_code in ('BI','CM','CF','TD','CG','CD','GQ','GA','ST','AO') then 'central'
   when new.country_code in ('KM','DJ','ER','ET','KE','MG','MW','MU','MZ','RW','SC','SO','SS','TZ','UG','ZM','ZW') then 'east' else 'southern' end;
  select r.code,r.name into v_region_code,v_region_name from public.africa_regions r where lower(r.code)=v_region_code limit 1;
  insert into public.africa_spectacle_host_cycles(cycle_year,edition_number,country_code,country_name,proposed_month,start_date,end_date,status,summary,is_public,display_order)
  values(new.proposed_edition_year,new.proposed_edition_number,new.country_code,new.country_name,extract(month from new.proposed_start_date)::smallint,new.proposed_start_date,new.proposed_end_date,'proposed','Official national hosting proposal accepted for public destination consideration. Proposed host: '||new.proposed_host_city||'.',true,100)
  on conflict(cycle_year,edition_number) do update set country_code=excluded.country_code,country_name=excluded.country_name,proposed_month=excluded.proposed_month,start_date=excluded.start_date,end_date=excluded.end_date,summary=excluded.summary,is_public=true,updated_at=now()
  where public.africa_spectacle_host_cycles.country_code=excluded.country_code returning id into v_host_cycle_id;
  if v_host_cycle_id is null then raise exception 'The proposed edition slot is already assigned to another country. Review the edition calendar before accepting this bid.'; end if;
  select id,slug into v_campaign_id,v_campaign_slug from public.destination_vote_campaigns
  where edition_year=new.proposed_edition_year and is_public=true and status in ('draft','scheduled','open') order by created_at desc limit 1;
  if v_campaign_id is null then
   v_campaign_slug:='next-africa-destination-'||new.proposed_edition_year::text;
   insert into public.destination_vote_campaigns(slug,title,subtitle,introduction,edition_year,status,is_public,results_public,require_all_regions,minimum_candidates_per_region)
   values(v_campaign_slug,'The World Chooses · '||new.proposed_edition_year::text,'Choose the next AFRICA SPECTACLE destination','Explore official national hosting bids and help shape the next African chapter of AFRICA SPECTACLE.',new.proposed_edition_year,'draft',true,false,true,2)
   on conflict(slug) do nothing;
   select id into v_campaign_id from public.destination_vote_campaigns where slug=v_campaign_slug limit 1;
  end if;
  insert into public.destination_vote_options(campaign_id,host_country_bid_id,country_code,country_name,destination_name,region_name,description,region_code,candidate_status,host_interest_status,local_consent_status,readiness_status,selection_rationale,source_name,source_url,evidence_summary,is_active,is_public,display_order)
  values(v_campaign_id,new.id,new.country_code,new.country_name,new.proposed_host_city,coalesce(v_region_name,'Africa'),'Official national hosting bid accepted for public destination consideration. Proposed dates: '||to_char(new.proposed_start_date,'DD Mon YYYY')||' – '||to_char(new.proposed_end_date,'DD Mon YYYY')||'.',v_region_code,'approved','expressed_interest','not_assessed','assessment_pending','Accepted national-level bid; final host award remains subject to the public vote and formal due diligence.','Official national bid documentation',new.supporting_evidence_url,new.government_endorsement_summary,true,true,100)
  on conflict(campaign_id,country_code,destination_name) do update set host_country_bid_id=excluded.host_country_bid_id,is_active=true,is_public=true,candidate_status='approved',source_name=excluded.source_name,source_url=excluded.source_url,evidence_summary=excluded.evidence_summary,updated_at=now()
  returning id into v_option_id;
  insert into public.destination_vote_evidence(option_id,source_type,publisher,source_title,source_url,evidence_note,is_primary)
  values(v_option_id,'government',new.bidding_institution,'Official national hosting bid and endorsement',new.supporting_evidence_url,new.government_endorsement_summary,true)
  on conflict(option_id,source_url) do nothing;
  update public.host_country_bids set host_cycle_id=v_host_cycle_id,destination_vote_option_id=v_option_id,reviewed_at=coalesce(reviewed_at,now()) where id=new.id;
 end if;
 return new;
end; $$;
drop trigger if exists publish_accepted_host_bid_trigger on public.host_country_bids;
create trigger publish_accepted_host_bid_trigger after insert or update of status on public.host_country_bids for each row execute function private.publish_accepted_host_bid();
