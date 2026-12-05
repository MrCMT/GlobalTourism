-- Inaugural Kenya Spectacle event booking requests.
-- Payments remain disabled until approved package prices and provider credentials are configured.
create table if not exists public.event_booking_requests (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  event_code text not null default 'KENYA_SPECTACLE_2027',
  event_start_date date not null default date '2027-07-23',
  event_end_date date not null default date '2027-07-25',
  booking_category text not null check (booking_category in ('individual','family','school_group','community_group','international_visitor','accessibility_support')),
  full_name text not null check (char_length(btrim(full_name)) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  phone_e164 text not null check (phone_e164 ~ '^\\+[1-9][0-9]{7,14}$'),
  country_iso2 char(2) not null check (country_iso2 ~ '^[A-Z]{2}$'),
  calling_code text not null check (calling_code ~ '^\\+[1-9][0-9]{0,3}$'),
  attendee_count integer not null check (attendee_count between 1 and 1000),
  accessibility_requirements text check (accessibility_requirements is null or char_length(accessibility_requirements) <= 1500),
  travel_support_interest text check (travel_support_interest is null or char_length(travel_support_interest) <= 1500),
  privacy_consent boolean not null check (privacy_consent),
  status text not null default 'received' check (status in ('received','under_review','awaiting_payment_setup','confirmed','declined','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint event_booking_dates_fixed check (event_start_date = date '2027-07-23' and event_end_date = date '2027-07-25')
);
create index if not exists event_booking_requests_created_at_idx on public.event_booking_requests(created_at desc);
create index if not exists event_booking_requests_status_idx on public.event_booking_requests(status, created_at desc);
alter table public.event_booking_requests enable row level security;
revoke all on public.event_booking_requests from anon, authenticated;
grant all on public.event_booking_requests to service_role;
comment on table public.event_booking_requests is 'Private event booking requests for AFRICA SPECTACLE inaugural Kenya Spectacle, 23–25 July 2027. This is not a protected-area entry permit.';
