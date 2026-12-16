drop trigger if exists destination_votes_increment_count on public.destination_votes;
drop function if exists public.increment_destination_vote_count();
create or replace function private.increment_destination_vote_count()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
begin
  update public.destination_vote_options
  set vote_count = vote_count + 1, updated_at = now()
  where id = new.option_id and campaign_id = new.campaign_id;
  if not found then
    raise exception 'Destination vote option is unavailable';
  end if;
  return new;
end;
$$;
revoke all on function private.increment_destination_vote_count() from public, anon, authenticated;
create trigger destination_votes_increment_count
after insert on public.destination_votes
for each row execute function private.increment_destination_vote_count();