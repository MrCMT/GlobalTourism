-- Explicitly grant public read access to the editions table.
-- Row visibility remains constrained by the editions RLS policies.
grant select on public.editions to anon, authenticated;
