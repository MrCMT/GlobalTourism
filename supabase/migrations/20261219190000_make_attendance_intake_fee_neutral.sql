begin;

-- Attendance requests are expressions of interest, not priced ticket orders.
alter table public.event_booking_requests
  alter column adult_price_per_day_kes drop not null,
  alter column child_price_per_day_kes drop not null,
  alter column child_price_per_day_kes drop default,
  alter column total_amount_kes drop not null,
  alter column status set default 'received',
  alter column event_code set default 'KENYA_EXPERIENCE_2027';

alter table public.event_booking_requests
  drop constraint if exists event_booking_price_matches_citizenship,
  drop constraint if exists event_booking_requests_adult_price_per_day_kes_check,
  drop constraint if exists event_booking_requests_child_price_per_day_kes_check,
  drop constraint if exists event_booking_requests_total_amount_kes_check,
  drop constraint if exists event_booking_total_matches_price;

comment on column public.event_booking_requests.adult_price_per_day_kes is
  'Null until a formally approved adult fee is configured from active registration terms.';
comment on column public.event_booking_requests.child_price_per_day_kes is
  'Null until a formally approved child fee and age policy are configured.';
comment on column public.event_booking_requests.total_amount_kes is
  'Null for attendance requests. Set only after an approved ticket category and fee have been applied.';
comment on table public.event_booking_requests is
  'Private attendance requests for THE KENYA EXPERIENCE, 23–25 July 2027. A request is not a ticket, confirmed booking, payment obligation or protected-area entry permit.';

-- Staff can review and update request status; no anonymous or general-user access.
drop policy if exists "event booking requests readable by authorised staff" on public.event_booking_requests;
drop policy if exists "event booking request status updates by authorised staff" on public.event_booking_requests;

create policy "event booking requests readable by authorised staff"
  on public.event_booking_requests
  for select
  to authenticated
  using (private.has_role(array['super_admin','platform_steward','edition_manager','registration_manager','finance_manager']::text[], null::uuid, null::uuid));

create policy "event booking request status updates by authorised staff"
  on public.event_booking_requests
  for update
  to authenticated
  using (private.has_role(array['super_admin','platform_steward','edition_manager','registration_manager','finance_manager']::text[], null::uuid, null::uuid))
  with check (private.has_role(array['super_admin','platform_steward','edition_manager','registration_manager','finance_manager']::text[], null::uuid, null::uuid));

revoke all on public.event_booking_requests from anon, authenticated;
grant select (
  id, reference_code, booking_category, full_name, email, phone_e164,
  country_iso2, citizenship_country_iso2, calling_code, event_days,
  adult_count, child_count, attendee_count, accessibility_requirements,
  travel_support_interest, plans_to_extend_kenya_stay, status, created_at, updated_at
) on public.event_booking_requests to authenticated;
grant update (status) on public.event_booking_requests to authenticated;
grant all on public.event_booking_requests to service_role;

commit;
