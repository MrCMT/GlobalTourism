-- Bid applicants may create only new, unreviewed submissions; they cannot self-accept or forge review/host linkage fields.
drop policy if exists "authorized national representatives can submit bids" on public.host_country_bids;
create policy "authorized national representatives can submit bids" on public.host_country_bids for insert to authenticated
with check(
 submitted_by=(select auth.uid())
 and representative_email=lower((select auth.jwt())->>'email')
 and status='submitted' and reviewed_by is null and reviewed_at is null
 and host_cycle_id is null and destination_vote_option_id is null and decision_note is null
 and (select private.is_verified_destination_voter())
 and exists(select 1 from public.host_country_bid_authorizations a
  where a.country_code=host_country_bids.country_code
   and a.representative_email=lower((select auth.jwt())->>'email')
   and a.representative_name=host_country_bids.representative_name
   and a.official_title=host_country_bids.representative_title
   and a.institution_name=host_country_bids.bidding_institution
   and a.institution_type=host_country_bids.institution_type and a.status='active')
 and not exists(select 1 from public.africa_spectacle_host_cycles h
  where h.country_code=host_country_bids.country_code
   and h.status in ('inaugural','confirmed','preparing','live','completed'))
);
