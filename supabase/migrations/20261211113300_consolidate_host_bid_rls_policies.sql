drop policy if exists "super admins manage host bid authorizations" on public.host_country_bid_authorizations;
drop policy if exists "host bid authorizations visible to platform admins" on public.host_country_bid_authorizations;
drop policy if exists "representatives can view their own host bid authorization" on public.host_country_bid_authorizations;

create policy "representatives and platform admins can read host bid authorizations"
on public.host_country_bid_authorizations for select to authenticated
using (
  (
    representative_email=lower((select auth.jwt())->>'email')
    and status='active'
  )
  or (select private.has_role(array['super_admin','platform_steward'],null,null))
);

create policy "super admins can create host bid authorizations"
on public.host_country_bid_authorizations for insert to authenticated
with check ((select private.has_role(array['super_admin'],null,null)));

create policy "super admins can update host bid authorizations"
on public.host_country_bid_authorizations for update to authenticated
using ((select private.has_role(array['super_admin'],null,null)))
with check ((select private.has_role(array['super_admin'],null,null)));

drop policy if exists "platform admins manage bid documents" on public.host_country_bid_documents;
