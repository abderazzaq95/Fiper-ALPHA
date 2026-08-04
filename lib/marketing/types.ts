import type { Bias, BiasSummaryItem, CalendarEvent, Candle, NewsItem, PriceTick } from "@/types/market";

export interface NoiseSignal {
  id: string;
  kind: "price" | "news" | "macro";
  label: string;
  meta: string;
  intensity: number;
}

export interface BiasMarketView {
  item: BiasSummaryItem;
  price: PriceTick;
  confidence: number;
  thesis: string;
  positiveFactors: string[];
  negativeFactors: string[];
  scenarios: Array<{ label: string; probability: number; copy: string; tone: Bias }>;
  invalidation: string;
}

export interface LandingMarketData {
  prices: PriceTick[];
  news: NewsItem[];
  calendar: CalendarEvent[];
  candles: Candle[];
  noise: NoiseSignal[];
  biasMarkets: BiasMarketView[];
  primaryEvent: CalendarEvent;
}
