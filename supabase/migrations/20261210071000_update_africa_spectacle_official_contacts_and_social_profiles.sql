-- Extend the AFRICA SPECTACLE organisation profile with owner-confirmed contact channels.
alter table public.organisations
  add column if not exists contact_emails jsonb not null default '[]'::jsonb;

update public.organisations
set
  website = 'https://www.africaspectacle.com',
  official_email = 'hello@africaspectacle.com',
  official_phone = '+254 728 538 676',
  phone_numbers = '[
    {"number":"+254 728 538 676","label":"General enquiries","purpose":"General enquiries and official contact"},
    {"number":"+254 725 687 559","label":"Partnerships","purpose":"Sponsors, partners and business enquiries"}
  ]'::jsonb,
  contact_emails = '[
    {"address":"hello@africaspectacle.com","label":"General enquiries","purpose":"Public enquiries and correspondence","primary":true},
    {"address":"partnerships@africaspectacle.com","label":"Partnerships","purpose":"Sponsors, investors and institutional partnerships","primary":false},
    {"address":"media@africaspectacle.com","label":"Media","purpose":"Journalists, press and media enquiries","primary":false},
    {"address":"live@africaspectacle.com","label":"Live operations","purpose":"Live event operations and visitor assistance","primary":false},
    {"address":"info@africaspectacle.com","label":"Information","purpose":"General information and legacy enquiries","primary":false}
  ]'::jsonb,
  social_links = '{
    "facebook":"https://www.facebook.com/africaspectacle",
    "instagram":"https://www.instagram.com/africaspectacle/",
    "tiktok":"https://www.tiktok.com/@africaspectacle",
    "youtube":"https://www.youtube.com/@africaspectacle",
    "linkedin":"https://www.linkedin.com/company/africaspectacle/",
    "x":"https://x.com/africaspectacle",
    "threads":"https://www.threads.net/@africaspectacle",
    "pinterest":"https://www.pinterest.com/africaspectacle/"
  }'::jsonb,
  updated_at = now()
where is_platform_profile = true;
