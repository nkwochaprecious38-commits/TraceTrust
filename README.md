# TraceTrust

Agent observability and evaluation platform. Next.js 16, React 19, TypeScript, Tailwind 4, Supabase.

## What works today
- Marketing site: homepage, pricing, product, compare, docs, guides, resources, blog, glossary and company pages.
- Auth: sign-up, sign-in, sign-out, password reset, protected `/dashboard` and `/admin` routes.
- App: overview, projects and API keys, traces list and detail, billing, settings.
- Ingest API: `POST /api/v1/traces` with a project API key; enforces the plan's monthly trace limit.
- Payments: plans activate only after verified payment (see below).

## Not built yet
Evaluators, datasets, issue detection (Beacon), the AI assistant (Tracy, needs `GEMINI_API_KEY`), TraceStore warehouse export and self-hosting. These pages are labelled "coming soon" on the site.

## Setup
```bash
cp .env.example .env.local   # fill in values
npm install
npm run dev
```

## Database (required once)
The Supabase project is shared with other apps. Every TraceTrust object is prefixed `tt_` and the migration never
touches existing tables. Paste each file in `supabase/migrations/` into the Supabase SQL editor and run them in order: `0001_tracetrust_core.sql` (tables, RLS) then `0002_tracetrust_grants.sql` (least-privilege table grants; this project does not auto-grant new tables to signed-in users, so without it the dashboard shows empty data).
Until then the dashboard shows a setup notice, and the newsletter, contact and ingest endpoints cannot store data.

## Payments
Plans: Starter $47, Professional $57, Enterprise $97 per month, via Selar hosted checkout links in `NEXT_PUBLIC_PLAN_LINK_*`.
A redirect proves nothing, so a plan is activated only by:
1. **Webhook** `POST /api/webhooks/selar?token=$SELAR_WEBHOOK_SECRET`. Applied automatically only when the status is paid, the currency is USD,
   the amount matches a plan and the buyer email matches an account. Anything else is stored as `needs_review`.
   The payload field names are best-effort guesses; verify against a real Selar payload before relying on it.
2. **Admin approval** at `/admin/payments` (emails in `ADMIN_EMAILS`) for claims and unmatched events.
Each order reference can be applied only once. One verified payment grants 31 days.

## Secrets
`SUPABASE_SERVICE_ROLE_KEY` bypasses Row Level Security: server-only, never commit it. `.env*` is git-ignored except `.env.example`.

## Placeholders to replace before launch
Sample customer names in the logo strip, testimonials, plan usage limits (chosen by the developer, not the business), and the privacy policy text (needs legal review).
