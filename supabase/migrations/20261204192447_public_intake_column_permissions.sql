revoke all on table public.public_intake_applications from anon, authenticated, public;
grant select on table public.public_intake_applications to authenticated;
grant update (status, review_notes, reviewed_by, reviewed_at, updated_at) on table public.public_intake_applications to authenticated;
grant all on table public.public_intake_applications to service_role;
