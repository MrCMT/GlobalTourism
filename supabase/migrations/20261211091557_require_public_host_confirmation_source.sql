alter table public.africa_spectacle_host_cycles
  drop constraint if exists africa_spectacle_host_cycles_confirmation_evidence_check;

alter table public.africa_spectacle_host_cycles
  add constraint africa_spectacle_host_cycles_confirmation_evidence_check
  check (
    status not in ('confirmed','preparing','live','completed')
    or (
      nullif(btrim(confirmation_reference), '') is not null
      and confirmation_reference ~* '^https?://[^[:space:]]+$'
      and confirmed_at is not null
    )
  );

comment on column public.africa_spectacle_host_cycles.confirmation_reference is
  'Public URL to an official host confirmation announcement or public record. Never store confidential agreement text or private document locations here.';
comment on column public.africa_spectacle_host_cycles.confirmed_at is
  'Public confirmation date. The signed agreement and full legal evidence remain in restricted governance records.';
