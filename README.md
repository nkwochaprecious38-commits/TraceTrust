# TraceTrust

Agent observability, evaluation and improvement platform. Next.js 16, React 19, TypeScript, Tailwind 4, Supabase.

## Status
Foundation only. Done: design system, header/footer, full homepage, `tt_` database migration, newsletter API.
Not yet built: other marketing pages, auth, dashboard, billing, AI features. See `STAGE1-AUDIT.md` for the reference audit.

## Setup
```bash
cp .env.example .env.local   # fill in values
npm install
npm run dev
```

## Database
This Supabase project is shared with other apps. Every TraceTrust object is prefixed `tt_` and the
migration never touches existing tables. Run `supabase/migrations/0001_tracetrust_core.sql` in the
Supabase SQL editor before using any database-backed feature (the newsletter form needs it).

## Secrets
`SUPABASE_SERVICE_ROLE_KEY` bypasses Row Level Security: server-only, never commit it. `.env*` is git-ignored.

## Payments
Plans link to Selar hosted checkouts via `NEXT_PUBLIC_PLAN_LINK_*`. A redirect is not proof of payment:
subscriptions only become `active` after verified confirmation (webhook or admin approval), not yet implemented.

## Placeholders to replace before launch
Customer logos, testimonials, compliance badges and the stats row are layout placeholders, not real claims.
