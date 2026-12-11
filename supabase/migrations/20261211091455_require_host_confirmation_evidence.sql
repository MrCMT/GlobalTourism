alter table public.africa_spectacle_host_cycles
  add column if not exists confirmation_reference text,
  add column if not exists confirmed_at timestamptz;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.africa_spectacle_host_cycles'::regclass
      and conname = 'africa_spectacle_host_cycles_confirmation_evidence_check'
  ) then
    alter table public.africa_spectacle_host_cycles
      add constraint africa_spectacle_host_cycles_confirmation_evidence_check
      check (
        status not in ('confirmed','preparing','live','completed')
        or (
          nullif(btrim(confirmation_reference), '') is not null
          and confirmed_at is not null
        )
      );
  end if;
end
$$;

comment on column public.africa_spectacle_host_cycles.confirmation_reference is
  'Internal reference to the signed host agreement or legally valid written authorisation. Not a public endorsement claim.';
comment on column public.africa_spectacle_host_cycles.confirmed_at is
  'Date on which the host agreement or written authorisation was formally confirmed.';
