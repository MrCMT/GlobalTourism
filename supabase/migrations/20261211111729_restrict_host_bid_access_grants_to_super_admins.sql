-- National bidding invitations are issued and revoked only by super administrators.
drop policy if exists "host bid authorizations manageable by platform admins" on public.host_country_bid_authorizations;
create policy "super admins manage host bid authorizations" on public.host_country_bid_authorizations for all to authenticated
using((select private.has_role(array['super_admin'],null,null)))
with check((select private.has_role(array['super_admin'],null,null)));
create policy "representatives can view their own host bid authorization" on public.host_country_bid_authorizations for select to authenticated
using(representative_email=lower((select auth.jwt())->>'email') and status='active');
