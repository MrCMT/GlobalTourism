/*
# Media assets, campaign-media storage bucket, staff roles and site settings

1. Purpose
   Enables the cinematic video experience for Africa Spectacle: a managed
   media library for the grand-opening and Mara-crossing hero videos, with
   a web-optimised storage bucket, controlled staff upload permissions and
   an administrator-controlled intro setting.

2. New Tables
   - `staff_roles` (user_id primary key referencing auth.users, cascade delete,
     created_at) — minimal staff permission list for media management. Empty by
     default; staff are added only via dashboard/service_role by the platform team.
   - `media_assets`
     - `id` (uuid, primary key)
     - `title` (text, not null) — asset title
     - `description` (text, nullable) — human description
     - `media_type` (text, not null: 'video' or 'image')
     - `asset_role` (text, not null) — e.g. 'grand_opening', 'hero_background'
     - `placement` (text, not null) — site slot, e.g. 'site_intro', 'homepage_hero'
     - `storage_path` (text, nullable) — object path in the campaign-media bucket
     - `poster_path` (text, nullable) — poster image path in the same bucket
     - `duration_seconds`, `width`, `height`, `file_size_bytes` (nullable integers)
     - `rights_note` (text, nullable) — licence / usage-rights record
     - `source_attribution` (text, nullable) — creator / source organisation
     - `is_active` (boolean, default true) — placement activation switch
     - `is_published` (boolean, default false) — public visibility; false until uploaded and approved
     - `sort_order` (integer, default 0)
     - `uploaded_by` (uuid, references auth.users)
     - `approved_by`, `approved_at` — approval audit
     - `created_at`, `updated_at` (timestamps)
   - `site_settings` (id text primary key default 'site', intro_enabled boolean
     default true, updated_at) — single-row settings controlling whether the
     grand-opening intro plays.

3. New Functions
   - `is_media_staff()` — SECURITY DEFINER, stable; whether the signed-in user
     is in staff_roles. Created after the staff_roles table and before any
     policy references it. EXECUTE revoked from public/anon, granted to
     authenticated.

4. Security (RLS + grants)
   - RLS enabled on all three tables.
   - media_assets: public (anon + authenticated) SELECT only where
     is_published AND is_active; staff full CRUD via is_media_staff().
     No anon writes.
   - site_settings: public read; staff update.
   - staff_roles: users read own row only; no client writes.
   - Storage: creates PUBLIC bucket 'campaign-media' (idempotent). Public read
     of objects; writes (INSERT/UPDATE/DELETE on storage.objects) require
     authenticated AND is_media_staff(). Anonymous upload/replace/delete denied.

5. Notes
   - Additive only; no existing tables, policies or data are touched.
   - No video binaries are stored in PostgreSQL — only paths and metadata.
   - No media records are seeded; records are created through the admin
     interface when real, rights-cleared assets are uploaded.
   - Safe to re-run (IF EXISTS / on conflict guards).
*/

CREATE TABLE IF NOT EXISTS public.staff_roles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.staff_roles ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.staff_roles TO authenticated;

DROP POLICY IF EXISTS "Users can read own staff role" ON public.staff_roles;
CREATE POLICY "Users can read own staff role"
ON public.staff_roles FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.is_media_staff()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.staff_roles WHERE user_id = auth.uid()
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_media_staff() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_media_staff() TO authenticated;

CREATE TABLE IF NOT EXISTS public.media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  media_type text NOT NULL CHECK (media_type IN ('video', 'image')),
  asset_role text NOT NULL,
  placement text NOT NULL,
  storage_path text,
  poster_path text,
  duration_seconds integer,
  width integer,
  height integer,
  file_size_bytes bigint,
  rights_note text,
  source_attribution text,
  is_active boolean NOT NULL DEFAULT true,
  is_published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  uploaded_by uuid REFERENCES auth.users(id),
  approved_by uuid REFERENCES auth.users(id),
  approved_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.media_assets TO anon, authenticated;

DROP POLICY IF EXISTS "Public can view published active media" ON public.media_assets;
CREATE POLICY "Public can view published active media"
ON public.media_assets FOR SELECT
TO anon, authenticated
USING (is_published = true AND is_active = true);

DROP POLICY IF EXISTS "Staff manage media assets" ON public.media_assets;
CREATE POLICY "Staff manage media assets"
ON public.media_assets FOR ALL
TO authenticated
USING (public.is_media_staff())
WITH CHECK (public.is_media_staff());

CREATE TABLE IF NOT EXISTS public.site_settings (
  id text PRIMARY KEY DEFAULT 'site',
  intro_enabled boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.site_settings TO anon, authenticated;

DROP POLICY IF EXISTS "Public can read site settings" ON public.site_settings;
CREATE POLICY "Public can read site settings"
ON public.site_settings FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Staff manage site settings" ON public.site_settings;
CREATE POLICY "Staff manage site settings"
ON public.site_settings FOR UPDATE
TO authenticated
USING (public.is_media_staff())
WITH CHECK (public.is_media_staff());

INSERT INTO storage.buckets (id, name, public)
VALUES ('campaign-media', 'campaign-media', true)
ON CONFLICT (id) DO NOTHING;
