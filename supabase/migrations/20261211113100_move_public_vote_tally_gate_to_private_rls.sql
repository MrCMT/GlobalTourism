create table if not exists private.destination_vote_tallies (
  option_id uuid primary key references public.destination_vote_options(id) on delete cascade,
  campaign_id uuid not null references public.destination_vote_campaigns(id) on delete cascade,
  vote_count bigint not null default 0 check (vote_count >= 0),
  updated_at timestamptz not null default now()
);

insert into private.destination_vote_tallies(option_id,campaign_id,vote_count)
select id,campaign_id,vote_count from public.destination_vote_options
on conflict(option_id) do update
set campaign_id=excluded.campaign_id,vote_count=excluded.vote_count,updated_at=now();

create or replace function private.sync_destination_vote_tally()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  if tg_op='DELETE' then
    delete from private.destination_vote_tallies where option_id=old.id;
    return old;
  end if;
  insert into private.destination_vote_tallies(option_id,campaign_id,vote_count)
  values(new.id,new.campaign_id,new.vote_count)
  on conflict(option_id) do update
  set campaign_id=excluded.campaign_id,vote_count=excluded.vote_count,updated_at=now();
  return new;
end;
$$;
revoke all on function private.sync_destination_vote_tally() from public,anon,authenticated;
drop trigger if exists sync_destination_vote_tally_trigger on public.destination_vote_options;
create trigger sync_destination_vote_tally_trigger after insert or update or delete on public.destination_vote_options
for each row execute function private.sync_destination_vote_tally();

create or replace function private.can_read_destination_vote_tallies(p_campaign_id uuid)
returns boolean language sql stable security definer set search_path=''
as $$
  select exists(
    select 1 from public.destination_vote_campaigns c
    where c.id=p_campaign_id and c.is_public=true and (
      (c.status='open' and c.starts_at is not null and c.ends_at is not null and now()>=c.starts_at and now()<c.ends_at)
      or (c.results_public=true and c.status in ('closed','results_published','archived'))
    )
  ) or (
    (select auth.uid()) is not null
    and (select private.has_role(array['super_admin','platform_steward'],null,null))
  );
$$;
revoke all on function private.can_read_destination_vote_tallies(uuid) from public;
grant execute on function private.can_read_destination_vote_tallies(uuid) to anon,authenticated;

alter table private.destination_vote_tallies enable row level security;
drop policy if exists "read authorised destination vote tallies" on private.destination_vote_tallies;
create policy "read authorised destination vote tallies" on private.destination_vote_tallies for select to anon,authenticated
using ((select private.can_read_destination_vote_tallies(campaign_id)));
revoke all on private.destination_vote_tallies from public,anon,authenticated;
grant usage on schema private to anon,authenticated;
grant select on private.destination_vote_tallies to anon,authenticated;

drop view if exists public.destination_vote_counts_public;
create view public.destination_vote_counts_public with (security_invoker=true,security_barrier=true)
as select campaign_id,option_id,vote_count from private.destination_vote_tallies;
revoke all on public.destination_vote_counts_public from public;
grant select on public.destination_vote_counts_public to anon,authenticated;
