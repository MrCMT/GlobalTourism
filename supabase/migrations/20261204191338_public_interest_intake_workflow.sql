-- Public participation intake. Applicant PII is never readable by anon/authenticated public users.
create table public.public_intake_applications (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  application_type text not null check (application_type in ('visitor','partner','sponsor','media','institution')),
  full_name text not null check (char_length(btrim(full_name)) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  phone text check (phone is null or char_length(phone) <= 40),
  organisation_name text check (organisation_name is null or char_length(organisation_name) <= 180),
  country_code char(2) not null default 'KE',
  county text check (county is null or char_length(county) <= 100),
  role_title text check (role_title is null or char_length(role_title) <= 120),
  category text check (category is null or char_length(category) <= 100),
  website text check (website is null or char_length(website) <= 300),
  message text check (message is null or char_length(message) <= 4000),
  privacy_consent boolean not null check (privacy_consent = true),
  status text not null default 'pending_review'
    check (status in ('pending_review','in_review','approved','declined','withdrawn')),
  review_notes text,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index public_intake_applications_queue_idx on public.public_intake_applications (application_type, status, created_at desc);
create index public_intake_applications_email_idx on public.public_intake_applications (lower(email));
alter table public.public_intake_applications enable row level security;
grant select, update on public.public_intake_applications to authenticated;
grant all on public.public_intake_applications to service_role;
create policy "intake applications readable by authorised staff"
on public.public_intake_applications for select to authenticated
using (private.has_role(array['super_admin','platform_steward','edition_manager','registration_manager','partner_manager','media_manager']::text[], null::uuid, null::uuid));
create policy "intake applications update by authorised staff"
on public.public_intake_applications for update to authenticated
using (private.has_role(array['super_admin','platform_steward','edition_manager','registration_manager','partner_manager','media_manager']::text[], null::uuid, null::uuid))
with check (private.has_role(array['super_admin','platform_steward','edition_manager','registration_manager','partner_manager','media_manager']::text[], null::uuid, null::uuid));
