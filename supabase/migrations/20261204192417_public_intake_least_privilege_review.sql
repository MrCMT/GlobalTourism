drop policy if exists "intake applications readable by authorised staff" on public.public_intake_applications;
drop policy if exists "intake applications update by authorised staff" on public.public_intake_applications;
create policy "intake applications readable by authorised staff" on public.public_intake_applications for select to authenticated
using (
  private.has_role(array['super_admin','platform_steward','edition_manager']::text[], null::uuid, null::uuid)
  or (application_type = 'visitor' and private.has_role(array['registration_manager']::text[], null::uuid, null::uuid))
  or (application_type in ('partner','institution') and private.has_role(array['partner_manager']::text[], null::uuid, null::uuid))
  or (application_type = 'sponsor' and private.has_role(array['partner_manager','finance_manager']::text[], null::uuid, null::uuid))
  or (application_type = 'media' and private.has_role(array['media_manager']::text[], null::uuid, null::uuid))
);
create policy "intake applications update by authorised staff" on public.public_intake_applications for update to authenticated
using (
  private.has_role(array['super_admin','platform_steward','edition_manager']::text[], null::uuid, null::uuid)
  or (application_type = 'visitor' and private.has_role(array['registration_manager']::text[], null::uuid, null::uuid))
  or (application_type in ('partner','institution') and private.has_role(array['partner_manager']::text[], null::uuid, null::uuid))
  or (application_type = 'sponsor' and private.has_role(array['partner_manager','finance_manager']::text[], null::uuid, null::uuid))
  or (application_type = 'media' and private.has_role(array['media_manager']::text[], null::uuid, null::uuid))
)
with check (
  private.has_role(array['super_admin','platform_steward','edition_manager']::text[], null::uuid, null::uuid)
  or (application_type = 'visitor' and private.has_role(array['registration_manager']::text[], null::uuid, null::uuid))
  or (application_type in ('partner','institution') and private.has_role(array['partner_manager']::text[], null::uuid, null::uuid))
  or (application_type = 'sponsor' and private.has_role(array['partner_manager','finance_manager']::text[], null::uuid, null::uuid))
  or (application_type = 'media' and private.has_role(array['media_manager']::text[], null::uuid, null::uuid))
);
