drop policy if exists "organisations read published or platform profile" on public.organisations;
create policy "organisations public listing"
on public.organisations
for select
to anon
using (public_listing and (verification_status = 'verified' or is_platform_profile = true));

create policy "organisations governance read"
on public.organisations
for select
to authenticated
using (private.has_role(ARRAY['super_admin'::text, 'platform_steward'::text, 'governance_admin'::text], NULL::uuid, NULL::uuid));
