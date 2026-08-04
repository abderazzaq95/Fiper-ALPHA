"""Sample/mock market data for the Fiper Alpha demo.

Nothing here is a live feed. Swap this module out for a real provider
(Twelve Data, Finnhub, Polygon.io, etc.) once one is chosen — see README.md.
"""
import random
import time

ASSETS = {
    "NQUSD": {"label": "Nasdaq 100", "base": 19850.0, "step": 12.0},
    "XAUUSD": {"label": "Gold", "base": 2385.0, "step": 3.5},
    "ESUSD": {"label": "S&P 500", "base": 5540.0, "step": 4.0},
    "BTCUSD": {"label": "Bitcoin", "base": 63500.0, "step": 180.0},
}

_state = {sym: cfg["base"] for sym, cfg in ASSETS.items()}
_start = time.time()

SAMPLE_HEADLINES = [
    {"asset": "NQUSD", "source": "Reuters", "headline": "Fed officials signal openness to a rate cut if inflation keeps cooling"},
    {"asset": "XAUUSD", "source": "Bloomberg", "headline": "Gold demand climbs as central banks continue record bullion purchases"},
    {"asset": "ESUSD", "source": "Bloomberg", "headline": "S&P 500 earnings season beats estimates, led by mega-cap tech"},
    {"asset": "BTCUSD", "source": "Reuters", "headline": "Bitcoin ETF inflows accelerate for a fifth straight week"},
    {"asset": "NQUSD", "source": "Reuters", "headline": "Chipmakers slide after export restriction rumors resurface"},
    {"asset": "XAUUSD", "source": "NASDAQ", "headline": "Dollar index weakens after soft jobs report, boosting safe havens"},
]

CALENDAR_EVENTS = [
    {"time": "08:30", "country": "US", "event": "Non-Farm Payrolls", "importance": "high", "forecast": "180K", "prior": "175K"},
    {"time": "10:00", "country": "US", "event": "ISM Services PMI", "importance": "medium", "forecast": "52.1", "prior": "51.4"},
    {"time": "14:00", "country": "US", "event": "FOMC Rate Decision", "importance": "high", "forecast": "5.25%-5.50%", "prior": "5.25%-5.50%"},
    {"time": "03:00", "country": "EU", "event": "ECB Press Conference", "importance": "medium", "forecast": "-", "prior": "-"},
    {"time": "21:30", "country": "CN", "event": "CPI y/y", "importance": "low", "forecast": "0.4%", "prior": "0.3%"},
]


def get_prices() -> list[dict]:
    out = []
    for sym, cfg in ASSETS.items():
        drift = random.uniform(-cfg["step"], cfg["step"])
        _state[sym] = max(0.0, _state[sym] + drift)
        change_pct = (_state[sym] - cfg["base"]) / cfg["base"] * 100
        bias = "bullish" if change_pct > 0.15 else "bearish" if change_pct < -0.15 else "neutral"
        out.append({
            "symbol": sym,
            "label": cfg["label"],
            "price": round(_state[sym], 2),
            "change_pct": round(change_pct, 2),
            "bias": bias,
        })
    return out


def get_bias_summary() -> list[dict]:
    prices = get_prices()
    out = []
    for p in prices:
        swing_bias = "bullish" if p["change_pct"] > 0 else "bearish" if p["change_pct"] < 0 else "neutral"
        day_bias = p["bias"]
        out.append({
            "symbol": p["symbol"],
            "label": p["label"],
            "day_bias": day_bias,
            "swing_bias": swing_bias,
        })
    return out


def get_raw_headlines() -> list[dict]:
    return SAMPLE_HEADLINES


def get_calendar() -> list[dict]:
    return CALENDAR_EVENTS
