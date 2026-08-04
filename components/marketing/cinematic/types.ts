import type { Bias, Impact, Sentiment } from "@/types/market";

export type HeroRendererMode = "procedural" | "frame-sequence" | "reduced-motion";

export interface HeroMarketDatum {
  symbol: string;
  label: string;
  price: number;
  changePct: number;
  bias: Bias;
}

export interface HeroNewsDatum {
  asset: string;
  source: string;
  headline: string;
  explanation: string;
  impact: Impact;
  sentiment: Sentiment;
  confidence: number;
}

