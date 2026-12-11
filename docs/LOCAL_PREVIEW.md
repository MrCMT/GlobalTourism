# AFRICA SPECTACLE — development preview and verification

The Vite development server uses port **3000**.

## 1. Use the current implementation branch

```bash
git fetch origin
git checkout feat/kenya-spectacle-bookings-payments
git pull --ff-only origin feat/kenya-spectacle-bookings-payments
```

Do not merge this development branch into `main` as part of preview testing.

## 2. Configure the browser-safe Supabase values

Copy `.env.example` to `.env.local` and set:

```env
VITE_SUPABASE_URL=https://sxjtwgwcxusxebweapod.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
VITE_MIGRATION_HERO_VIDEO_URL=
VITE_MAP_STYLE_URL=
```

The video URL and map-style override are optional. Leave them blank to use the static hero artwork and the built-in OpenFreeMap style.

**Never put a Supabase service-role key, database password, or secret API key in a `VITE_` variable.** Those variables are bundled into browser code.

## 3. Install, check and start

```bash
npm ci
npm run typecheck
npm run lint
npm run build
npm run dev -- --host 0.0.0.0 --port 3000
```

Open `http://localhost:3000` and check the key public routes:

- `/` — homepage
- `/founding-story` — founding story
- `/calendar` — event calendar
- `/motherland` — MOTHERLAND editorial experience
- `/experience` — Africa Spectacle experience
- `/discover` — destination discovery
- `/migration` — migration exploration
- `/intelligence` — migration intelligence hub
- `/intelligence/species` — species information
- `/intelligence/cycle` — migration cycle
- `/intelligence/habitats-threats` — habitats and threats
- `/intelligence/evidence` — evidence library
- `/intelligence/bulletins` — intelligence bulletins
- `/observations` — public observation feed
- `/participate` — public participation
- `/attend` — attendance information
- `/book` — booking request
- `/travel` — travel and accommodation
- `/partners` — partners
- `/media` — media centre
- `/contact` — contact details
- `/privacy`, `/terms`, `/responsible-tourism` — policy pages

Protected routes such as `/admin/intake`, `/participate/observe`, and `/participate/my-observations` require an authorised account.

## 4. Test safely

- Use clearly synthetic contact details; do not submit real personal information as test data.
- Do not test live payment collection: it is not enabled.
- A booking request is not a confirmed booking or reserve-entry permit.
- Do not create test submissions in production unless a cleanup plan has been agreed.
- A local preview is not a production deployment and does not confirm event dates, venues, capacity, permits or partner agreements.
