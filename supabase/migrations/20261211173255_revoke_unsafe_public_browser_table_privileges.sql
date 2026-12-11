-- Remove browser-role table privileges that bypass row-level security or enable schema changes.
-- Public write flows use validated Edge Functions; authenticated DML remains governed by RLS policies.
DO $$
DECLARE
  target record;
BEGIN
  FOR target IN
    SELECT schemaname, tablename
    FROM pg_tables
    WHERE schemaname = 'public'
  LOOP
    EXECUTE format(
      'REVOKE TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON TABLE %I.%I FROM PUBLIC, anon, authenticated',
      target.schemaname,
      target.tablename
    );
    EXECUTE format(
      'REVOKE INSERT, UPDATE, DELETE ON TABLE %I.%I FROM PUBLIC, anon',
      target.schemaname,
      target.tablename
    );
  END LOOP;
END
$$;
