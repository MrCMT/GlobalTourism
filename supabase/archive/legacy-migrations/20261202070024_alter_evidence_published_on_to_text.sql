/*
# Change intelligence_evidence.published_on to text

1. Modified Tables
- `intelligence_evidence`: column `published_on` changes type from date to text.
  Records use descriptive period strings ("1970s–present", "ongoing") because many
  long-running monitoring programmes do not have a single publication date, and the
  platform's honesty principle forbids inventing precise dates.

2. Security
- No policy changes.

3. Notes
- ALTER ... USING preserves nothing (the column is empty), but is written with a
  USING clause so the statement is valid in all cases.
*/
ALTER TABLE intelligence_evidence
  ALTER COLUMN published_on TYPE text USING published_on::text;