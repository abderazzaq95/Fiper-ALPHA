export type Bias = "bullish" | "bearish" | "neutral";
export type Impact = "high" | "medium" | "low";
export type Sentiment = "positive" | "neutral" | "negative";
export type AlertSeverity = "high" | "medium" | "low";

export interface Asset {
  symbol: string;
  label: string;
}

export interface PriceTick extends Asset {
  price: number;
  changePct: number;
  bias: Bias;
}

export interface BiasSummaryItem extends Asset {
  dayBias: Bias;
  swingBias: Bias;
}

export interface NewsItem {
  asset: string;
  source: string;
  headline: string;
  impact: Impact;
  sentiment: Sentiment;
  bias: Bias;
  explanation: string;
  /** 0-100 — how confident the scoring model is in this call. */
  confidence: number;
}

export interface CalendarEvent {
  time: string;
  country: string;
  event: string;
  importance: Impact;
  forecast: string;
  prior: string;
}

export interface Candle {
  /** Unix seconds — matches lightweight-charts' expected time format. */
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface WatchlistItem extends Asset {
  price: number;
  changePct: number;
  bias: Bias;
  addedAt: string;
}

export interface Alert {
  id: string;
  symbol: string;
  severity: AlertSeverity;
  message: string;
  createdAt: string;
}
