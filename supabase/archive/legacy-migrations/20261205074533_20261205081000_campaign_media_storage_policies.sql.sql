/*
# Storage access policies for the campaign-media bucket

1. Purpose
   Controls who can read, upload, replace and delete objects in the
   'campaign-media' storage bucket created in the previous migration.

2. Security changes
   - Public (anon + authenticated) SELECT on objects in campaign-media:
     the bucket is public, so published video/poster files can be delivered
     to visitors by URL.
   - INSERT / UPDATE / DELETE on objects in campaign-media: only for
     authenticated users who are in public.staff_roles (via is_media_staff()).
     Anonymous upload, replace and delete are denied.
   - UPDATE policy also names WITH CHECK so staff cannot move objects into
     a state they could not create.

3. Notes
   - Additive; targets storage.objects only for bucket_id = 'campaign-media'.
   - Safe to re-run (drop-if-exists before each create).
*/

DROP POLICY IF EXISTS "Public read campaign media objects" ON storage.objects;
CREATE POLICY "Public read campaign media objects"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'campaign-media');

DROP POLICY IF EXISTS "Staff upload campaign media objects" ON storage.objects;
CREATE POLICY "Staff upload campaign media objects"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'campaign-media'
  AND public.is_media_staff()
);

DROP POLICY IF EXISTS "Staff update campaign media objects" ON storage.objects;
CREATE POLICY "Staff update campaign media objects"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'campaign-media'
  AND public.is_media_staff()
)
WITH CHECK (
  bucket_id = 'campaign-media'
  AND public.is_media_staff()
);

DROP POLICY IF EXISTS "Staff delete campaign media objects" ON storage.objects;
CREATE POLICY "Staff delete campaign media objects"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'campaign-media'
  AND public.is_media_staff()
);
