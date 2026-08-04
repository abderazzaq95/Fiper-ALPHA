# quant-api (optional, not the main backend)

> **Status: optional future microservice.** Fiper Alpha's primary backend is now the
> Next.js app (server routes + Supabase), fed by n8n workflows. This FastAPI service is
> kept around only as a future home for Python-heavy work — quantitative models, ML
> inference, or anything that doesn't fit naturally in n8n/Node. Nothing here currently
> runs as part of the live app.

This was the original FastAPI backend built during the first pass of Fiper Alpha (mock
market data + a real Claude-backed news-scoring endpoint). It still runs standalone if
needed — see below — but the Next.js app does not call it.

## Running it standalone

```bash
cd services/quant-api
cp .env.example .env   # fill in ANTHROPIC_API_KEY
pip install -r requirements.txt
uvicorn main:app --port 8010 --reload
```

## What's here

| File | Purpose |
|---|---|
| `main.py` | FastAPI app: `/api/prices`, `/api/bias-summary`, `/api/calendar`, `/api/news` |
| `ai_bias.py` | Real Claude API call to score news headlines (impact/sentiment/bias) |
| `mock_data.py` | Mock price/news/calendar sample data |
