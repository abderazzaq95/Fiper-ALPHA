import { mockMarketDataProvider } from "./mock";
import type { MarketDataProvider } from "./types";

// Single switch point: swap this export for a real provider once one is
// chosen (see services/quant-api or a future lib/data-providers/live.ts).
export const marketDataProvider: MarketDataProvider = mockMarketDataProvider;

export type { MarketDataProvider } from "./types";
