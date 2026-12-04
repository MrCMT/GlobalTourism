# Run the AFRICA SPECTACLE preview locally

The Vite development server uses port **3000**.

## 1. Get the implementation branch

```bash
git clone https://github.com/MrCMT/GlobalTourism.git
cd GlobalTourism
git fetch origin
git checkout feat/africa-spectacle-end-to-end
```

If the repository is already cloned, run:

```bash
git fetch origin
git checkout feat/africa-spectacle-end-to-end
git pull
```

## 2. Configure Supabase

Copy `.env.example` to `.env.local` and set the public browser configuration:

```env
VITE_SUPABASE_URL=https://sxjtwgwcxusxebweapod.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
VITE_MIGRATION_HERO_VIDEO_URL=
VITE_MIGRATION_HERO_POSTER_URL=
VITE_MAP_STYLE_URL=
```

Use the Supabase publishable key from the project API settings. Never use the service-role key in this file or in any browser environment variable.

The migration film and map style can remain blank for the local fallback experience. Only add media URLs for assets with documented usage rights.

## 3. Install and run

```bash
npm ci
npm run dev -- --host 0.0.0.0 --port 3000
```

Open:

- `http://localhost:3000` — home
- `http://localhost:3000/participate` — five-pathway interest form
- `http://localhost:3000/attend` — participation information
- `http://localhost:3000/admin/intake` — staff application queue (requires an authorised account)
- `http://localhost:3000/privacy` — privacy notice
- `http://localhost:3000/terms` — preliminary participation terms

## 4. Safety notes

- The public intake Edge Function is deployed to the existing Supabase project.
- Do not add service-role credentials to `.env.local`.
- External SMTP delivery and real payment collection remain disabled.
- Do not submit real personal information while testing. Use clearly synthetic test details and remove test records after validation.
- A local preview is not a production deployment and does not confirm event dates, venue, capacity, permits or partner agreements.
