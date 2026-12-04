# AFRICA SPECTACLE — Iteration 2: Intake and access verification

**Date:** 4 December 2026  
**Project:** `sxjtwgwcxusxebweapod`  
**Branch:** `feat/africa-spectacle-end-to-end`  
**Scope:** verify the deployed public-intake function, table grants, RLS policies, current Auth accounts and the available preview runtime.

## 1. Runtime / browser preview discovery

The user's connected Google AI Studio workspace reports:
- Vite development server started on port 3000.
- Vite reports `http://localhost:3000/`.
- Preview panel and app debug connection are present.
- The workspace also reports **“Changes from GitHub are available to pull.”**

This is evidence that an AI Studio workspace preview server is already running, not evidence that the current end-to-end branch is loaded in that workspace. The connected browser in this session supports reading tabs but not clicking the GitHub pull control or operating the preview UI. The separate execution container cannot clone GitHub (DNS/network resolution unavailable), so a second local server could not be started here.

**Required:** pull the latest `feat/africa-spectacle-end-to-end` branch into the AI Studio workspace, then reload Preview. Confirm that `/participate` and `/admin/intake` are available before live UI testing.

## 2. Deployed Edge Function

Supabase reports `public-interest-intake` is ACTIVE at version 3, with JWT verification disabled for the intentionally public endpoint. Source inspection confirms:
- POST only; OPTIONS preflight supported.
- JSON object validation and 16 KB content-length limit.
- Five allowed application types: visitor, partner, sponsor, media, institution.
- Full name, email, two-letter country code and privacy consent required.
- Organisation required for partner, sponsor, media and institution.
- Participation description required for sponsor, media and institution.
- Group size constrained to 1–1,000.
- Honeypot returns neutral accepted response without storing a record.
- 5 submissions per hashed source IP per 15-minute window.
- Successful records get a reference and `pending_review` status.
- No SMTP, email, payment, ticket or booking side effect.

**Important:** source inspection is not an HTTP execution test. A positive submission and each negative response have not yet been exercised over the live endpoint.

## 3. Database permission checks

Live catalog checks returned:

| Table | RLS | Anonymous SELECT | Anonymous INSERT | Authenticated SELECT | Authenticated table UPDATE | Service-role INSERT |
|---|---:|---:|---:|---:|---:|---:|
| `public_intake_applications` | On | Denied | Denied | Granted, filtered by RLS | Denied | Granted |
| `public_intake_rate_limits` | On | Denied | Denied | Denied | Denied | Granted |

Authenticated column-level UPDATE for `public_intake_applications.status` is granted; the review policy further restricts which staff roles may update each application type. The policy grants only review-field column updates (status, review notes, reviewer, review time and update timestamp).

Both new tables currently contain **zero rows**. No synthetic or personal applicant data was inserted during these checks.

## 4. Actual Auth account and role evidence

The nine previously specified accounts were checked against `auth.users` and `public.user_roles`.

- `cosymwas@gmail.com`: exists and has `super_admin`.
- `kinangofu01@gmail.com` through `kinangofu07@gmail.com`: not present in Auth at the time of this check.
- `nacecbo@gmail.com`: not present in Auth at the time of this check.

A role-function check using the existing super-admin's identity returned:
- `super_admin`: true.
- `platform_steward`, `edition_manager`, `registration_manager`, `partner_manager`, `finance_manager`, `media_manager`: false.

The policy mapping is present in database RLS:
- Visitor → registration manager.
- Partner and institution → partner manager.
- Sponsor → partner manager or finance manager.
- Media → media manager.
- Super admin, platform steward and edition manager → all categories.

**Acceptance status:** policy definitions and the existing super-admin identity have been checked. Actual positive and negative login/session tests for the eight staff accounts are blocked because those Auth users and role assignments do not yet exist. Do not fabricate identities or insert directly into `auth.users`. Create/invite staff using Supabase Auth's supported dashboard or invitation flow, then assign least-privilege roles and test each login.

## 5. Browser/API acceptance tests still required

The following are not yet passed:
1. Valid visitor submission; confirm returned reference and private DB row.
2. Valid partner, sponsor, media and institution submissions.
3. Missing/invalid email, missing consent, invalid pathway, missing organisation, missing required description and invalid group size rejected.
4. Honeypot filled → neutral response and no DB row.
5. Oversized payload rejected.
6. Sixth submission in a 15-minute window rejected with 429.
7. Anonymous SELECT/INSERT against the table denied over PostgREST.
8. Super-admin login sees all five categories and can change only review fields.
9. Each staff role sees only its assigned categories; cross-category reads and writes denied.
10. Non-staff authenticated account sees no applications and cannot update any application.
11. Keyboard-only and screen-reader form flow; mobile/tablet/desktop responsive checks.
12. Test rows deleted after acceptance, with the deletion recorded.

## 6. Security note: rate-limit concurrency

The current implementation counts then inserts rate-limit events in separate operations. This is adequate for basic abuse throttling but is not atomic under concurrent requests. Before public promotion at scale, replace it with a database-side atomic rate-limit function (for example an advisory lock or a per-window counter with an atomic upsert) and add a scheduled retention cleanup for hashed-IP rows. Do not describe the current limiter as concurrency-proof.

## 7. Release boundaries

- SMTP and all external email delivery remain disabled.
- Payments and payment-provider callbacks remain disabled.
- No payment credentials or service-role keys are placed in browser code.
- Existing project RLS remains enabled.
- No PR merge or production launch is authorised by this report.

**Iteration 2 outcome:** database grants and RLS policy definitions pass the inspected checks; actual staff-account matrix and live browser/API submission tests remain blocked pending workspace branch pull and Auth account provisioning. The platform is not production-ready and is not 99% complete.
