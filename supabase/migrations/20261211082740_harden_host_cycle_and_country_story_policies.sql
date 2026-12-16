create index if not exists country_story_collections_host_cycle_id_idx
  on public.country_story_collections (host_cycle_id);

drop policy if exists "platform stewards manage host cycles" on public.africa_spectacle_host_cycles;
create policy "platform stewards insert host cycles" on public.africa_spectacle_host_cycles
  for insert to authenticated
  with check ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));
create policy "platform stewards update host cycles" on public.africa_spectacle_host_cycles
  for update to authenticated
  using ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)))
  with check ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));
create policy "platform stewards delete host cycles" on public.africa_spectacle_host_cycles
  for delete to authenticated
  using ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));

drop policy if exists "platform stewards manage country story collections" on public.country_story_collections;
create policy "platform stewards insert country story collections" on public.country_story_collections
  for insert to authenticated
  with check ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));
create policy "platform stewards update country story collections" on public.country_story_collections
  for update to authenticated
  using ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)))
  with check ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));
create policy "platform stewards delete country story collections" on public.country_story_collections
  for delete to authenticated
  using ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));

drop policy if exists "platform stewards manage country story episodes" on public.country_story_episodes;
create policy "platform stewards insert country story episodes" on public.country_story_episodes
  for insert to authenticated
  with check ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));
create policy "platform stewards update country story episodes" on public.country_story_episodes
  for update to authenticated
  using ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)))
  with check ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));
create policy "platform stewards delete country story episodes" on public.country_story_episodes
  for delete to authenticated
  using ((select private.has_role(array['super_admin','platform_steward'], null::uuid, null::uuid)));
