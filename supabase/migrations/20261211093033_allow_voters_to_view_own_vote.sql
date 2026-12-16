grant select on public.destination_votes to authenticated;
create policy "voters can view only their own destination vote"
on public.destination_votes for select to authenticated
using (user_id = (select auth.uid()));