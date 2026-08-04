# Fiper Alpha

A market-intelligence product for Fiper, inspired by mrktedge.ai's feature set
(AI-scored news, daily bias per asset, economic calendar). Fully standalone — its own
folder, own dependencies, own `.env`s. Does not touch or depend on the separate Fiper
WhatsApp/Maqsam analytics platform (a different project, in a different folder).

No content, copy, or branding was copied from mrktedge.ai — only the general product
concept and layout structure.

## Architecture (migration in progress)

The project is mid-migration from a static HTML/CSS/JS + FastAPI build to:

- **Next.js (App Router) + TypeScript (strict)** — the main app
- **Supabase** — Postgres, auth, realtime, user data
- **n8n** — market data ingestion, news processing, AI analysis, alerts, scheduling
- **FastAPI** — demoted to an optional future microservice (`services/quant-api/`),
  not the main backend

See `.claude/plans` history for the full phased roadmap. Current status:

| Phase | Scope | Status |
|---|---|---|
| 0 | Next.js scaffold, strict TS, lint, env validation, FastAPI → `services/quant-api/` | ✅ done |
| 1 | Marketing/landing page ported to App Router, design preserved, mock data provider | ✅ done |
| 2 | Terminal-grade dashboard (`/dashboard`): sidebar, header, mobile nav, ticker, market cards, candlestick chart, bias, AI news, calendar, watchlist, alerts — mock data only | ✅ done |
| 3 | Supabase auth, protected routes | not started |
| 4 | n8n ingestion API routes + Supabase market-intel schema | not started |
| 5 | Remove legacy static `frontend/` once Next.js has parity | not started |

## Running the new Next.js app

```bash
npm install
npm run dev      # http://localhost:3000
npm run typecheck
npm run lint
npm run build
```

Currently uses **mock data only** (`lib/data-providers/mock.ts`) — no live market-data
provider, no Supabase connection yet. See `lib/data-providers/types.ts` for the
provider interface a real implementation will satisfy later. The provider now also
covers `getCandles`, `getWatchlist`, and `getAlerts` for the dashboard at `/dashboard`.

## Running the legacy static site (kept for side-by-side comparison)

The original static HTML/CSS/JS frontend + FastAPI backend still exist, untouched,
for comparing against the Next.js rebuild during migration:

```bash
# static frontend
cd frontend && python -m http.server 5500   # http://localhost:5500

# optional FastAPI backend it can talk to
cd services/quant-api
cp .env.example .env   # fill in ANTHROPIC_API_KEY
pip install -r requirements.txt
uvicorn main:app --port 8010 --reload
```

The Next.js dashboard at `/dashboard` now has full functional parity with (and goes
well beyond) the legacy `frontend/dashboard.html`. `frontend/` stays in place until
you've confirmed the new one and are ready for Phase 5 cleanup — nothing has been
deleted yet.

## Environment variables

See `lib/env/client.ts` (client-safe, `NEXT_PUBLIC_*`) and `lib/env/server.ts`
(server-only secrets) for what's validated and where. Both are validated lazily, so
`npm run dev`/`build` work today without any of them set — only code paths that
actually need Supabase/Anthropic/n8n will require them, once those phases land.

## Not included yet

- Payment/subscription processing (pricing section is UI only; "Early access" is a
  placeholder pending a real pricing decision)
- Supabase connection (credentials pending; Phase 3)
- Live market-data or news provider (Phase 4 territory once one is chosen)
- Fabricated testimonials — the social-proof section uses real, verifiable stats
  (bilingual support, asset count) instead of invented customer quotes
