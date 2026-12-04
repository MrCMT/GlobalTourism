-- Explicitly restrict applicant PII to authorised staff and the server-side intake function.
revoke all on table public.public_intake_applications from anon, authenticated, public;
grant select, update on table public.public_intake_applications to authenticated;
grant all on table public.public_intake_applications to service_role;
