# Migration film — media procurement brief

## Intended opening sequence

The hero film should feel like one continuous journey into the Great Migration. The edit should move through:

1. A wide establishing shot of wildebeest grazing across the Maasai Mara plains.
2. Herds gathering and moving across the savannah.
3. The approach to a river crossing, with anticipation and scale.
4. The river crossing itself, with large herds entering the water and climbing the opposite bank.
5. A wide aerial or elevated shot that restores the scale of the Serengeti–Mara ecosystem.

Target a 20–35 second hero loop, with a shorter 8–12 second mobile edit if required. Use natural sound only when separately licensed; the website must start muted. Avoid a sequence that implies a guaranteed crossing date or that all animals move as one herd.

## Stock-footage candidates for review (not yet licensed)

These are procurement leads, not approved assets. Preview the complete clips and verify the licence terms before purchase or publication.

- **Grazing / plains movement:** [Depositphotos — Wildebeest on grasslands of Masai Mara](https://depositphotos.com/video/wildebeest-on-grasslands-of-masai-mara-163373062.html). The listing describes a 21-second 16:9 clip with up to 1920×1080 delivery and a Standard License for commercial use. Confirm that the selected licence covers the campaign's intended global web, social, event-screen and paid-promotion uses.
- **River crossing:** [Pond5 — Great Wildebeest Migration Crossing Mara River in East Africa, Kenya](https://www.pond5.com/stock-footage/item/101053157-great-wildebeest-migration-crossing-mara-river-east-africa-k). The listing describes a 14-second 1920×1080 H.264 MP4 and a $39 individual licence at the time reviewed. Preview the clip and verify the licence covers editing, public website display, social promotion, event screens and any broadcast use.
- **Alternative 4K crossing:** [Pond5 — Wildebeest Crossing the Mara River During the Great Migration in Kenya](https://www.pond5.com/stock-footage/item/120412671-wildebeest-crossing-mara-river-during-great-migration-kenya). The listing describes HD and 4K H.264 versions with individual commercial licensing; listed pricing was $119 for HD and $149 for 4K at the time reviewed. Recheck the current price and rights before purchase.

## Rights and provenance checklist

For every selected clip, retain:
- Original creator / videographer and exact asset identifier.
- Purchase receipt, licence certificate and a copy of the licence terms in force on purchase.
- Permitted media, territory, duration, paid-advertising and event-screen rights.
- Whether edits, crops, colour grading, overlays, subtitles and derivative campaign edits are allowed.
- Required attribution and restrictions on sublicensing or sponsor reuse.
- Original file checksum, resolution, frame rate, codec, duration and audio status.
- Caption, location, date filmed (if supplied), ecological context and accessibility description.

Do not publish a preview/watermarked file. Do not assume a stock licence allows every use (particularly broadcast, paid advertising, sublicensing to sponsors or use in third-party campaign films).

## Technical delivery

- Preferred master: 4K or 1080p, 16:9, H.264 MP4; keep the original master unchanged.
- Web encodes: H.264 MP4, optimised bitrate and keyframe interval; consider WebM AV1/VP9 only after browser and CDN testing.
- Poster: WebP, responsive crop, with a mobile-specific composition if needed.
- Store media in managed object storage/CDN, not in Git history or a database text column.
- Record each cleared asset in the existing media asset workflow only after rights review; set publication state to published and rights state to cleared only after evidence is stored.
- Configure `VITE_MIGRATION_HERO_VIDEO_URL` and `VITE_MIGRATION_HERO_POSTER_URL` in the deployment environment after the licensed file is uploaded.

## Status

No stock clip has been purchased, uploaded or approved for use yet. The hero component is video-ready but intentionally displays its designed fallback until an approved source is configured.
