-- Keep raw tallies private. Expose them through a narrowly scoped view that
-- returns counts only during an open voting window, after publication, or to stewards.
revoke select on table public.destination_vote_options from anon, authenticated;
revoke select (vote_count) on table public.destination_vote_options from anon, authenticated;

grant select (
  id, campaign_id, country_code, country_name, destination_name, region_name,
  description, image_url, image_alt, source_name, source_url, rights_note,
  display_order, is_active, is_public, created_at, updated_at, region_code,
  candidate_status, host_interest_status, local_consent_status, readiness_status,
  selection_rationale, experience_themes, evidence_summary, last_verified_at,
  verification_due_at, host_country_bid_id
) on table public.destination_vote_options to anon, authenticated;

create or replace view public.destination_vote_counts_public
with (security_barrier = true)
as
select
  o.campaign_id,
  o.id as option_id,
  case
    when (
      c.status = 'open'
      and c.starts_at is not null
      and c.ends_at is not null
      and now() >= c.starts_at
      and now() < c.ends_at
    )
    or (
      c.results_public = true
      and c.status in ('closed', 'results_published', 'archived')
    )
    or (
      (select auth.uid()) is not null
      and private.has_role(array['super_admin', 'platform_steward'], null, null)
    )
    then o.vote_count
    else null::bigint
  end as vote_count
from public.destination_vote_options o
join public.destination_vote_campaigns c on c.id = o.campaign_id
where o.is_public = true
  and o.is_active = true
  and c.is_public = true;

revoke all on public.destination_vote_counts_public from public;
grant select on public.destination_vote_counts_public to anon, authenticated;
