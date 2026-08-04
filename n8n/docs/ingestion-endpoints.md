# n8n ingestion — planned design (not yet implemented)

No n8n instance is running against this project yet. This doc captures the intended
contract so a workflow can be built against it once one exists, and so the eventual
Next.js route handlers (Phase 4) have a spec to implement to.

## Why n8n, not direct DB writes

n8n owns market-data ingestion, news processing, AI analysis, alerting, and
scheduling. It talks to this app only through the routes below — it never gets
direct Supabase credentials. That keeps the trust boundary at the HTTP layer, where
it's easy to rotate a single shared secret instead of a service-role key.

## Auth

Every request from n8n must include:

```
Authorization: Bearer <N8N_WEBHOOK_SECRET>
```

`N8N_WEBHOOK_SECRET` is a server-only env var (see `lib/env/server.ts`), validated
with zod, never exposed to the client. Requests without a matching header get a 401
before touching any data.

## Planned endpoints (`app/api/ingest/*`, Phase 4)

### `POST /api/ingest/news`
One AI-scored headline per call (n8n does the Claude/LLM call upstream and sends the
result here — this app doesn't call an LLM itself for ingestion).

```json
{
  "asset": "XAUUSD",
  "source": "Reuters",
  "headline": "string",
  "impact": "high | medium | low",
  "sentiment": "positive | neutral | negative",
  "bias": "bullish | bearish | neutral",
  "explanation": "one plain-language sentence",
  "publishedAt": "2026-01-01T00:00:00Z"
}
```

### `POST /api/ingest/calendar`
Upserts one economic calendar event.

```json
{
  "time": "08:30",
  "country": "US",
  "event": "Non-Farm Payrolls",
  "importance": "high | medium | low",
  "forecast": "180K",
  "prior": "175K"
}
```

### `POST /api/ingest/alerts` (tentative — firms up once Phase 3 alerting is designed)
System-generated alerts (as opposed to user-configured price alerts, which are
written directly by the app, not by n8n).

## What n8n is expected to run on a schedule

- Poll market-data provider(s) → normalize → (future) write price snapshots
- Poll news sources → score via LLM → `POST /api/ingest/news`
- Poll an economic calendar source → `POST /api/ingest/calendar`
- Evaluate alert conditions → `POST /api/ingest/alerts`

None of this is live yet. This file is the spec; the route handlers and Supabase
tables that back them arrive together in Phase 4.
