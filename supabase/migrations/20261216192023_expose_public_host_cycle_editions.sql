-- Public readers may resolve the edition attached to a public host-cycle record.
-- Other planned/draft editions remain private unless their host cycle is public.
drop policy if exists "published editions readable" on public.editions;

create policy "public host-cycle editions and published editions are readable"
on public.editions
for select
to anon, authenticated
using (
  status = any (array['open','live','completed']::text[])
  or exists (
    select 1
    from public.africa_spectacle_host_cycles hc
    where hc.id = host_cycle_id
      and hc.is_public = true
  )
  or (select private.has_role(array['super_admin','platform_steward','edition_manager'], null::uuid, null::uuid))
);
