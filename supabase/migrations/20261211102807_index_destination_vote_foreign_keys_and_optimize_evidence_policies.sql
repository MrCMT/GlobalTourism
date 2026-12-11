create index if not exists destination_vote_options_region_code_idx on public.destination_vote_options(region_code);
create index if not exists destination_votes_user_id_idx on public.destination_votes(user_id);

drop policy if exists "public can read evidence for published destination candidates" on public.destination_vote_evidence;
drop policy if exists "platform stewards manage destination evidence" on public.destination_vote_evidence;
create policy "read evidence for public candidates or platform stewards" on public.destination_vote_evidence
for select to anon, authenticated
using (
 exists (
  select 1 from public.destination_vote_options o
  join public.destination_vote_campaigns c on c.id=o.campaign_id
  where o.id=option_id and o.is_public=true and o.is_active=true and c.is_public=true
 )
 or private.has_role(ARRAY['super_admin','platform_steward']::text[],NULL::uuid,NULL::uuid)
);
create policy "platform stewards insert destination evidence" on public.destination_vote_evidence
for insert to authenticated
with check (private.has_role(ARRAY['super_admin','platform_steward']::text[],NULL::uuid,NULL::uuid));
create policy "platform stewards update destination evidence" on public.destination_vote_evidence
for update to authenticated
using (private.has_role(ARRAY['super_admin','platform_steward']::text[],NULL::uuid,NULL::uuid))
with check (private.has_role(ARRAY['super_admin','platform_steward']::text[],NULL::uuid,NULL::uuid));
create policy "platform stewards delete destination evidence" on public.destination_vote_evidence
for delete to authenticated
using (private.has_role(ARRAY['super_admin','platform_steward']::text[],NULL::uuid,NULL::uuid));
