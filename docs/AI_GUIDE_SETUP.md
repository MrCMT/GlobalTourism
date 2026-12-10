# AFRICA SPECTACLE AI Guide — deployment requirements

The visitor-guide interface and Edge Function source are committed, but the live AI endpoint is intentionally not deployed until its provider secret and abuse controls are configured.

## Required secret

Set `OPENAI_API_KEY` in Supabase Dashboard → Project Settings → Edge Functions → Secrets. Never place this key in a `VITE_*` variable, browser code, GitHub source, or a public database table.

## Function

Deploy `supabase/functions/africa-spectacle-guide/index.ts` as `africa-spectacle-guide`.

The function uses the server-side `OPENAI_API_KEY` secret and the `gpt-4o-mini` model. It returns a 503 when the secret is missing. It is designed to answer only within the approved AFRICA SPECTACLE brand and visitor-information context.

## Public endpoint security gate

The visitor interface is available to unauthenticated website visitors. Before deploying this function with JWT verification disabled, configure an effective public abuse-control layer (for example, Cloudflare Turnstile plus server-side verification and persistent per-IP/session rate limiting). The in-memory edge runtime alone is not an adequate production rate limiter.

Do not expose the provider key to the browser. Do not deploy the public function until the abuse-control decision has been implemented and tested.

## Conversation history

The interface stores the last 30 chat messages in the visitor's browser local storage. This is browser-local history, not a cross-device account history. Clearing browser storage removes that local history.
