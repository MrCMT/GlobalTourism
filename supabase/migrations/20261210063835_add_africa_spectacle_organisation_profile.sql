alter table public.organisations
  add column if not exists postal_address text,
  add column if not exists social_links jsonb not null default '{}'::jsonb,
  add column if not exists profile_tagline text,
  add column if not exists logo_url text,
  add column if not exists profile_slug text,
  add column if not exists is_platform_profile boolean not null default false;

comment on column public.organisations.social_links is 'Official social profile URLs keyed by platform; empty until each account is confirmed.';
comment on column public.organisations.is_platform_profile is 'Marks the AFRICA SPECTACLE platform organisation profile for public display; does not imply regulatory verification.';
comment on column public.organisations.postal_address is 'Postal address text. Placeholder values must be clearly labelled until confirmed.';

insert into public.organisations (
  legal_name, trading_name, organisation_type, country_code, town,
  physical_address, postal_address, official_email, official_phone,
  description, profile_tagline, logo_url, profile_slug, social_links,
  verification_status, public_listing, is_platform_profile
)
select
  'AFRICA SPECTACLE',
  'AFRICA SPECTACLE',
  'other',
  'KE',
  'Nairobi',
  'Westend, Westlands, Nairobi, Kenya (proposed office; exact building and suite to be confirmed)',
  'P.O. Box XXX-00100, Nairobi, Kenya (placeholder)',
  'info@africaspectacle.com',
  '+254 728 538 676',
  'A global African tourism, culture and experience platform founded in Kenya. Public profile seeded with initial contact details. Legal registration details and final office address remain to be confirmed.',
  'The World Comes to Witness Africa.',
  '/africa-spectacle-golden-emblem.svg',
  'africa-spectacle',
  '{}'::jsonb,
  'unverified',
  true,
  true
where not exists (
  select 1 from public.organisations
  where is_platform_profile = true
     or lower(coalesce(trading_name,'')) = 'africa spectacle'
);

update public.organisations
set
  trading_name = coalesce(nullif(trading_name,''), 'AFRICA SPECTACLE'),
  town = coalesce(nullif(town,''), 'Nairobi'),
  physical_address = coalesce(nullif(physical_address,''), 'Westend, Westlands, Nairobi, Kenya (proposed office; exact building and suite to be confirmed)'),
  postal_address = coalesce(nullif(postal_address,''), 'P.O. Box XXX-00100, Nairobi, Kenya (placeholder)'),
  official_email = coalesce(nullif(official_email,''), 'info@africaspectacle.com'),
  official_phone = coalesce(nullif(official_phone,''), '+254 728 538 676'),
  description = coalesce(nullif(description,''), 'A global African tourism, culture and experience platform founded in Kenya. Legal registration details and final office address remain to be confirmed.'),
  profile_tagline = coalesce(nullif(profile_tagline,''), 'The World Comes to Witness Africa.'),
  logo_url = coalesce(nullif(logo_url,''), '/africa-spectacle-golden-emblem.svg'),
  profile_slug = coalesce(nullif(profile_slug,''), 'africa-spectacle'),
  social_links = coalesce(social_links, '{}'::jsonb),
  public_listing = true,
  is_platform_profile = true,
  updated_at = now()
where is_platform_profile = true
   or lower(coalesce(trading_name,'')) = 'africa spectacle';

drop policy if exists "organisations read published or governance" on public.organisations;
create policy "organisations read published or platform profile"
on public.organisations
for select
to anon, authenticated
using (
  (public_listing and (verification_status = 'verified' or is_platform_profile = true))
  or private.has_role(ARRAY['super_admin'::text, 'platform_steward'::text, 'governance_admin'::text], NULL::uuid, NULL::uuid)
);
