-- Explicit deny policies document that internal operational tables are never client-readable or client-writable.
-- Edge Functions using the service_role retain their intended server-side access.
create policy "deny client access to intake rate limits"
on public.public_intake_rate_limits
for all
to anon, authenticated
using (false)
with check (false);

create policy "deny client access to payment webhook events"
on private.payment_webhook_events
for all
to anon, authenticated
using (false)
with check (false);
