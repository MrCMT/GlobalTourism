-- Private booking requests and KES ticket-price snapshots for the inaugural Kenya Spectacle.
create table if not exists public.event_booking_requests (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  event_code text not null default 'KENYA_SPECTACLE_2027',
  event_start_date date not null default date '2027-07-23',
  event_end_date date not null default date '2027-07-25',
  booking_category text not null check (booking_category in ('individual','family','school_group','community_group','international_visitor','accessibility_support')),
  full_name text not null check (char_length(btrim(full_name)) between 2 and 120),
  email text not null check (char_length(email) between 3 and 254),
  phone_e164 text not null check (phone_e164 ~ '^[+][1-9][0-9]{7,14}$'),
  country_iso2 char(2) not null check (country_iso2 ~ '^[A-Z]{2}$'),
  citizenship_country_iso2 char(2) not null check (citizenship_country_iso2 ~ '^[A-Z]{2}$'),
  calling_code text not null check (calling_code ~ '^[+][1-9][0-9]{0,3}$'),
  event_days text[] not null check (cardinality(event_days) between 1 and 3 and event_days <@ array['friday','saturday','sunday']::text[]),
  adult_count integer not null check (adult_count between 0 and 1000),
  child_count integer not null check (child_count between 0 and 1000),
  attendee_count integer generated always as (adult_count + child_count) stored,
  adult_price_per_day_kes integer not null check (adult_price_per_day_kes in (10000,15000)),
  child_price_per_day_kes integer not null default 5000 check (child_price_per_day_kes = 5000),
  total_amount_kes integer not null check (total_amount_kes > 0 and total_amount_kes <= 45000000),
  accessibility_requirements text check (accessibility_requirements is null or char_length(accessibility_requirements) <= 1500),
  travel_support_interest text check (travel_support_interest is null or char_length(travel_support_interest) <= 1500),
  plans_to_extend_kenya_stay boolean not null default false,
  privacy_consent boolean not null check (privacy_consent),
  status text not null default 'awaiting_payment_setup' check (status in ('received','under_review','awaiting_payment_setup','payment_pending','confirmed','declined','cancelled')),
  payment_provider text check (payment_provider is null or payment_provider in ('stripe','mpesa','test')),
  payment_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint event_booking_dates_fixed check (event_start_date = date '2027-07-23' and event_end_date = date '2027-07-25'),
  constraint event_booking_has_attendees check (adult_count + child_count between 1 and 1000),
  constraint event_booking_price_matches_citizenship check (
    (citizenship_country_iso2 = 'KE' and adult_price_per_day_kes = 10000)
    or (citizenship_country_iso2 <> 'KE' and adult_price_per_day_kes = 15000)
  ),
  constraint event_booking_total_matches_price check (
    total_amount_kes = (adult_count * adult_price_per_day_kes + child_count * child_price_per_day_kes) * cardinality(event_days)
  )
);
create index if not exists event_booking_requests_created_at_idx on public.event_booking_requests(created_at desc);
create index if not exists event_booking_requests_status_idx on public.event_booking_requests(status, created_at desc);
create index if not exists event_booking_requests_event_days_idx on public.event_booking_requests using gin(event_days);
alter table public.event_booking_requests enable row level security;
revoke all on public.event_booking_requests from anon, authenticated;
grant all on public.event_booking_requests to service_role;
comment on table public.event_booking_requests is 'Private event booking requests for AFRICA SPECTACLE inaugural Kenya Spectacle, 23–25 July 2027. KES prices are per person per selected event day. A booking is not a protected-area entry permit.';
