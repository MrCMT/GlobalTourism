drop policy if exists "verified account holders may cast one destination vote" on public.destination_votes;
create policy "verified account holders may cast one destination vote"
on public.destination_votes for insert to authenticated
with check (
  user_id = (select auth.uid())
  and coalesce(((select auth.jwt())->>'is_anonymous')::boolean,false) = false
  and exists (
    select 1 from public.destination_vote_campaigns c
    where c.id = destination_votes.campaign_id
      and c.status = 'open'
      and c.is_public = true
      and c.starts_at is not null and c.ends_at is not null
      and now() >= c.starts_at and now() < c.ends_at
  )
  and exists (
    select 1 from public.destination_vote_options o
    where o.id = destination_votes.option_id
      and o.campaign_id = destination_votes.campaign_id
      and o.is_active = true and o.is_public = true
  )
);