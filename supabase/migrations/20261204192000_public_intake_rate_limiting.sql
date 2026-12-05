create table public.public_intake_rate_limits (
  id uuid primary key default gen_random_uuid(),
  ip_hash text not null,
  created_at timestamptz not null default now()
);
create index public_intake_rate_limits_window_idx on public.public_intake_rate_limits (ip_hash, created_at desc);
alter table public.public_intake_rate_limits enable row level security;
revoke all on table public.public_intake_rate_limits from anon, authenticated, public;
grant all on table public.public_intake_rate_limits to service_role;
