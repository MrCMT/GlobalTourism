# Project memory

## Product intent & audience

- **The Great Kenya Migration Experience** — a premium, production-grade digital platform for Kenya's wildebeest migration.
- Audience: international tourists, conservationists, researchers, Kenyan/local communities, global campaign supporters.
- Core sections: Migration Explorer (signature interactive map), Intelligence Centre, Observations, Conservation, Experiences, Communities, Learning, Media, Participate, 2027 Inaugural Campaign, Administration.
- Governing principle: migration is the hero; intelligence explains it; ecosystem sustains it; conservation protects it; communities give human meaning; tourism connects people; global campaign brings the story to the world.
- User is founder/product owner; assistant handles technical execution and expert guidance.

## Brand personality & voice

- Editorial, cinematic, authoritative, premium — "beautiful, not cookie cutter."
- Honest and transparent: never fabricate data, never claim completion before testing, never hide errors.
- Respectful representation of communities and wildlife; sensitive location data protected.
- Technical decisions explained in accessible language without compromising engineering standards.

## Visual design & UX direction

- Palette: deep savannah green, earth/soil tones, warm sand, natural gold, charcoal.
- Editorial typography, generous spacing, cinematic hero imagery (licensed stock placeholders until campaign photography available).
- Lucide React for icons; Tailwind CSS for styling; `@/` path alias for imports.
- Responsive layouts tested on desktop and mobile; accessible navigation, keyboard support, appropriate contrast, meaningful page titles/metadata.
- Custom 404 page required; loading, error, and empty states throughout.
- Map layers must visually distinguish established geography, historical science, indicative seasonal patterns, and verified vs unverified observations.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript (confirmed). Supabase JS client and Lucide already installed.
- New dependencies limited to routing, TanStack Query, and a mapping library — no UI theme/icon packages.
- Modular folder structure: `src/{app,components/{layout,navigation,common,maps,wildlife,intelligence,conservation,experiences,education,media},pages,hooks,services/{supabase,intelligence,observations},types,utils,styles}`.
- Central Supabase client via env vars; public keys only in browser; service-role/ admin tokens never exposed client-side.
- Authentication via existing Supabase Auth only — no second auth system; admin access enforced by Supabase RLS and backend functions, never frontend code.
- Observations flow: Submitted → Under review → Verified/Rejected; only approved observations public; unreviewed never published.
- Nine-phase build plan: Foundation → Homepage → Migration Explorer → Intelligence Centre → Observations → Conservation/Experiences/Communities → Learning/Media/Participate → Campaign/Admin → QA.
- No destructive DB changes; no duplicate backend infrastructure; no fabricated data; maintain file creation/modification record.
- 2027 campaign page uses clearly labelled planning information; no invented sponsors, venues, ticketing, government endorsements, or approved event calendars.

## Open questions & assumptions

- Supabase project not yet connected through Bolt integration — user needs to click-through connect in Bolt UI before backend inspection can proceed.
- Intelligence feed endpoint is live but currently returning a server error (backend issue); must be diagnosed once Supabase is linked.
- Actual database tables, columns, RLS policies, and edge function response shapes are unknown — must be inspected read-only before generating TypeScript types or writing integration code.
- Phases 4+ (Intelligence Centre, Observations, Admin) are blocked until Supabase connection is live and feed endpoint is healthy.
- Placeholder imagery used until campaign photography is supplied.