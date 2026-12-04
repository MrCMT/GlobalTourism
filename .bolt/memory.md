# Project memory

## Product intent & audience

- **The Great Kenya Migration Experience** — a premium, production-grade digital platform for Kenya's wildebeest migration.
- Audience: international tourists, conservationists, researchers, Kenyan/local communities, global campaign supporters.
- Core sections: Migration Explorer (signature interactive map), Intelligence Centre, Observations, Conservation, Experiences, Communities, Learning, Media, Participate, 2027 Inaugural Campaign, Administration.
- Governing principle: migration is the hero; intelligence explains it; ecosystem sustains it; conservation protects it; communities give human meaning; tourism connects people; global campaign brings the story to the world.
- User is founder/product owner; assistant handles technical execution and expert guidance.

## Brand personality & voice

- Editorial, cinematic, authoritative, premium.
- Honest and transparent: never fabricate data, never claim completion before testing, never hide errors.
- Respectful representation of communities and wildlife; sensitive location data protected.
- Technical decisions explained in accessible language without compromising engineering standards.

## Visual design & UX direction

- Palette: deep savannah green, earth/soil tones, warm sand, natural gold, charcoal.
- Editorial typography, generous spacing, cinematic hero imagery (licensed stock placeholders until campaign photography available).
- Lucide React for icons; Tailwind CSS for styling; `@/` path alias for imports.
- Responsive layouts on desktop and mobile; accessible navigation, keyboard support, appropriate contrast, meaningful page titles/metadata.
- Custom 404 page; loading, error, and empty states throughout.
- Map layers must visually distinguish established geography, historical science, indicative seasonal patterns, and verified vs unverified observations.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript. Supabase JS client and Lucide installed.
- New dependencies limited to routing, TanStack Query, and a mapping library — no UI theme/icon packages.
- Modular folder structure: `src/{app,components/{layout,navigation,common,maps,wildlife,intelligence,conservation,experiences,education,media},pages,hooks,services/{supabase,intelligence,observations},types,utils,styles}`.
- **FROZEN user directive: Supabase Postgres is the ONLY database.** No other database, mock client, local-storage fallback, or substitute may ever be introduced — even when the app errors.
- A mock/fake database briefly existed and was permanently deleted; the app must fail fast with a clear startup error if the Supabase connection file (`.env`) is missing rather than fall back to any substitute.
- The `.env` connection file has been wiped multiple times (excluded from snapshots by design); the assistant committed to restoring it on request.
- Central Supabase client via env vars; public keys only in browser; service-role/admin tokens never exposed client-side.
- Authentication via Supabase Auth only; admin access enforced by Supabase RLS and backend functions, never frontend code.
- Observations flow: Submitted → Under review → Verified/Rejected; only approved observations public; unreviewed never published.
- Nine-phase build plan: Foundation → Homepage → Migration Explorer → Intelligence Centre → Observations → Conservation/Experiences/Communities → Learning/Media/Participate → Campaign/Admin → QA.
- No destructive DB changes; no duplicate backend infrastructure; no fabricated data; maintain file creation/modification record.
- 2027 campaign page uses clearly labelled planning information; no invented sponsors, venues, ticketing, government endorsements, or approved event calendars.
- Supabase schema inspected: intelligence tables (8 species, 8 habitats/threats, 6 evidence records, 3 bulletins), 47 counties, observations table with review pipeline. RLS correctly protects submissions (owner-only) and exposes only verified public observations.
- Phases 1–3 complete: foundation, homepage/hero, intelligence pages, observation submission/status pages, sign-in/sign-up (11 real pages) wired into `AppRoutes.tsx`. Build and typecheck pass; live data confirmed end-to-end.

## Open questions & assumptions

- Phase 4 next: remaining editorial pages (Ecosystem, Conservation, Experiences, Communities, Learn, Stories, Participate, 2027 campaign) plus admin tooling for reviewing submitted observations.
- Placeholder imagery used until campaign photography is supplied.
- Risk: `.env` may be wiped again (has happened multiple times); user should refresh preview after restoration, and report startup error for instant fix.