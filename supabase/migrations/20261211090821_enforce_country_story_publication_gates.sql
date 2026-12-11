create or replace function public.enforce_country_story_publication()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
begin
  if tg_table_name = 'country_story_episodes' then
    if new.content_type = '15_minute_spotlight' and new.duration_seconds is distinct from 900 then
      raise exception 'A 15-Minute Global Spotlight must have a duration of exactly 900 seconds.';
    end if;

    if new.status = 'published' and (
      nullif(btrim(new.video_url), '') is null
      or nullif(btrim(new.thumbnail_url), '') is null
      or nullif(btrim(new.source_name), '') is null
      or nullif(btrim(new.source_url), '') is null
      or nullif(btrim(new.rights_note), '') is null
    ) then
      raise exception 'Publishing requires a video, thumbnail, named source, source URL and documented rights note.';
    end if;
  elsif tg_table_name = 'country_story_collections' then
    if new.is_published is distinct from (new.status = 'published') then
      raise exception 'A country collection must have matching published status and public visibility.';
    end if;

    if new.is_published and not exists (
      select 1 from public.country_story_episodes e
      where e.collection_id = new.id and e.status = 'published'
    ) then
      raise exception 'Publish at least one cleared editorial episode before publishing a country collection.';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists enforce_country_story_episode_publication on public.country_story_episodes;
create trigger enforce_country_story_episode_publication
before insert or update on public.country_story_episodes
for each row execute function public.enforce_country_story_publication();

drop trigger if exists enforce_country_story_collection_publication on public.country_story_collections;
create trigger enforce_country_story_collection_publication
before insert or update on public.country_story_collections
for each row execute function public.enforce_country_story_publication();

comment on function public.enforce_country_story_publication() is
  'Enforces editorial publication gates for AFRICA SPECTACLE country stories. Runs as invoker and does not bypass RLS.';
