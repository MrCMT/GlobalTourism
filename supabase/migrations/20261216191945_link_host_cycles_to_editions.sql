-- Batch 2: connect the permanent host-cycle record to its time-bound edition.
-- Country identity remains canonical on africa_spectacle_host_cycles.country_code.
-- Programme activities and event venues already reference editions.id.

alter table public.editions
  add column if not exists host_cycle_id uuid;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'editions_host_cycle_id_fkey'
      and conrelid = 'public.editions'::regclass
  ) then
    alter table public.editions
      add constraint editions_host_cycle_id_fkey
      foreign key (host_cycle_id)
      references public.africa_spectacle_host_cycles(id)
      on delete restrict;
  end if;
end
$$;

create unique index if not exists editions_host_cycle_id_unique
  on public.editions (host_cycle_id)
  where host_cycle_id is not null;

-- Backfill only the Kenya 2027 edition whose country, year and dates match
-- the inaugural host-cycle record exactly. Proposed future hosts are untouched.
update public.editions e
set host_cycle_id = hc.id,
    updated_at = now()
from public.africa_spectacle_host_cycles hc
where e.edition_year = hc.cycle_year
  and e.edition_year = 2027
  and e.edition_type = 'national'
  and e.start_date = hc.start_date
  and e.end_date = hc.end_date
  and hc.country_code = 'KE'
  and hc.edition_number = 1
  and e.host_cycle_id is null;
