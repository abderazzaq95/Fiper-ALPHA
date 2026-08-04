import type {
  Alert,
  BiasSummaryItem,
  Candle,
  CalendarEvent,
  NewsItem,
  PriceTick,
  WatchlistItem,
} from "@/types/market";

/**
 * Seam between the app and wherever market data actually comes from.
 * Swap `mockMarketDataProvider` for a real implementation (Twelve Data,
 * Finnhub, an n8n-fed Supabase table, etc.) without touching call sites.
 */
export interface MarketDataProvider {
  getPrices(): Promise<PriceTick[]>;
  getBiasSummary(): Promise<BiasSummaryItem[]>;
  getNews(): Promise<NewsItem[]>;
  getCalendar(): Promise<CalendarEvent[]>;
  getCandles(symbol: string): Promise<Candle[]>;
  getWatchlist(): Promise<WatchlistItem[]>;
  getAlerts(): Promise<Alert[]>;
}
