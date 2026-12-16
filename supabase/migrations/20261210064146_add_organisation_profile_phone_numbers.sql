alter table public.organisations
  add column if not exists phone_numbers jsonb not null default '[]'::jsonb;

comment on column public.organisations.phone_numbers is 'Public contact telephone numbers in display order.';

update public.organisations
set phone_numbers = case
  when jsonb_typeof(phone_numbers) = 'array' and jsonb_array_length(phone_numbers) > 0 then phone_numbers
  when nullif(official_phone, '') is not null then jsonb_build_array(official_phone)
  else '[]'::jsonb
end,
updated_at = now()
where is_platform_profile = true;
