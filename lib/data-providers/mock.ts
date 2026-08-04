import type { MarketDataProvider } from "./types";
import type {
  Alert,
  Asset,
  BiasSummaryItem,
  Candle,
  CalendarEvent,
  NewsItem,
  PriceTick,
  WatchlistItem,
} from "@/types/market";

interface AssetConfig extends Asset {
  base: number;
  step: number;
}

const ASSETS: AssetConfig[] = [
  { symbol: "NQUSD", label: "Nasdaq 100", base: 19850.0, step: 12.0 },
  { symbol: "XAUUSD", label: "Gold", base: 2385.0, step: 3.5 },
  { symbol: "ESUSD", label: "S&P 500", base: 5540.0, step: 4.0 },
  { symbol: "BTCUSD", label: "Bitcoin", base: 63500.0, step: 180.0 },
];

// Module-level state gives the ticker a believable random walk across
// requests within a single server process. Purely cosmetic for the mock
// provider — a real provider replacing this has no equivalent state.
const state = new Map<string, number>(ASSETS.map((a) => [a.symbol, a.base]));

// One dashboard render calls computePrices() from several independent
// sections (overview, chart, bias, watchlist). Without this cache each call
// advances the random walk again, so the same symbol would show a different
// price in each widget within a single page load. Short-lived so the ticker
// still moves between page loads/refreshes.
const PRICE_CACHE_WINDOW_MS = 1000;
let cachedPrices: PriceTick[] | null = null;
let cachedAt = 0;

// Simulated network latency so Suspense loading states are actually
// observable during development instead of resolving in the same tick.
const NETWORK_DELAY_MS = 300;
function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), NETWORK_DELAY_MS));
}

const NEWS: NewsItem[] = [
  {
    asset: "NQUSD",
    source: "Reuters",
    headline:
      "Fed officials signal openness to a rate cut if inflation keeps cooling",
    impact: "high",
    sentiment: "positive",
    bias: "bullish",
    explanation:
      "Lower rate expectations tend to lift growth-sensitive tech names.",
    confidence: 82,
  },
  {
    asset: "XAUUSD",
    source: "Bloomberg",
    headline:
      "Gold demand climbs as central banks continue record bullion purchases",
    impact: "medium",
    sentiment: "positive",
    bias: "bullish",
    explanation:
      "Sustained official-sector buying supports a steady bid under gold.",
    confidence: 71,
  },
  {
    asset: "BTCUSD",
    source: "Reuters",
    headline: "Bitcoin ETF inflows accelerate for a fifth straight week",
    impact: "medium",
    sentiment: "positive",
    bias: "bullish",
    explanation:
      "Consistent ETF inflows signal durable institutional demand.",
    confidence: 64,
  },
];

const CALENDAR: CalendarEvent[] = [
  { time: "08:30", country: "US", event: "Non-Farm Payrolls", importance: "high", forecast: "180K", prior: "175K" },
  { time: "10:00", country: "US", event: "ISM Services PMI", importance: "medium", forecast: "52.1", prior: "51.4" },
  { time: "14:00", country: "US", event: "FOMC Rate Decision", importance: "high", forecast: "5.25%-5.50%", prior: "5.25%-5.50%" },
  { time: "03:00", country: "EU", event: "ECB Press Conference", importance: "medium", forecast: "-", prior: "-" },
  { time: "21:30", country: "CN", event: "CPI y/y", importance: "low", forecast: "0.4%", prior: "0.3%" },
];

const ALERTS: Alert[] = [
  {
    id: "1",
    symbol: "XAUUSD",
    severity: "medium",
    message: "Gold up 0.8% in the last hour on a weaker dollar.",
    createdAt: "2026-08-03T07:12:00Z",
  },
  {
    id: "2",
    symbol: "BTCUSD",
    severity: "high",
    message: "Bitcoin broke below its 50-day moving average.",
    createdAt: "2026-08-03T05:40:00Z",
  },
];

function biasFromChange(changePct: number): "bullish" | "bearish" | "neutral" {
  if (changePct > 0.15) return "bullish";
  if (changePct < -0.15) return "bearish";
  return "neutral";
}

function computePrices(): PriceTick[] {
  const now = Date.now();
  if (cachedPrices && now - cachedAt < PRICE_CACHE_WINDOW_MS) {
    return cachedPrices;
  }

  const prices = ASSETS.map((asset) => {
    const drift = (Math.random() * 2 - 1) * asset.step;
    const next = Math.max(0, (state.get(asset.symbol) ?? asset.base) + drift);
    state.set(asset.symbol, next);
    const changePct = ((next - asset.base) / asset.base) * 100;
    return {
      symbol: asset.symbol,
      label: asset.label,
      price: Math.round(next * 100) / 100,
      changePct: Math.round(changePct * 100) / 100,
      bias: biasFromChange(changePct),
    };
  });

  cachedPrices = prices;
  cachedAt = now;
  return prices;
}

async function getPrices(): Promise<PriceTick[]> {
  return delay(computePrices());
}

async function getBiasSummary(): Promise<BiasSummaryItem[]> {
  const prices = computePrices();
  return delay(
    prices.map((p) => ({
      symbol: p.symbol,
      label: p.label,
      dayBias: p.bias,
      swingBias: p.changePct > 0 ? "bullish" : p.changePct < 0 ? "bearish" : "neutral",
    }))
  );
}

async function getNews(): Promise<NewsItem[]> {
  return delay(NEWS);
}

async function getCalendar(): Promise<CalendarEvent[]> {
  return delay(CALENDAR);
}

async function getCandles(symbol: string): Promise<Candle[]> {
  const asset = ASSETS.find((a) => a.symbol === symbol);
  if (!asset) {
    throw new Error(`Unknown symbol: ${symbol}`);
  }

  const days = 90;
  const now = Math.floor(Date.now() / 1000);
  const daySeconds = 24 * 60 * 60;
  let price = asset.base * 0.94;
  const candles: Candle[] = [];

  for (let i = days; i >= 0; i--) {
    const open = price;
    const drift = (Math.random() * 2 - 1) * asset.step * 0.6;
    const close = Math.max(0, open + drift);
    const high = Math.max(open, close) + Math.random() * asset.step * 0.3;
    const low = Math.max(0, Math.min(open, close) - Math.random() * asset.step * 0.3);
    candles.push({
      time: now - i * daySeconds,
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
    });
    price = close;
  }

  return delay(candles);
}

async function getWatchlist(): Promise<WatchlistItem[]> {
  const prices = computePrices();
  const addedAt = ["2026-06-01T00:00:00Z", "2026-06-14T00:00:00Z", "2026-07-02T00:00:00Z"];
  return delay(
    prices.slice(0, 3).map((p, i) => ({
      symbol: p.symbol,
      label: p.label,
      price: p.price,
      changePct: p.changePct,
      bias: p.bias,
      addedAt: addedAt[i] ?? addedAt[0]!,
    }))
  );
}

async function getAlerts(): Promise<Alert[]> {
  return delay(ALERTS);
}

export const mockMarketDataProvider: MarketDataProvider = {
  getPrices,
  getBiasSummary,
  getNews,
  getCalendar,
  getCandles,
  getWatchlist,
  getAlerts,
};
