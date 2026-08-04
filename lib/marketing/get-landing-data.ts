import "server-only";
import { marketDataProvider } from "@/lib/data-providers";
import type { MarketingDictionary } from "@/lib/marketing/dictionaries";
import type { BiasMarketView, LandingMarketData, NoiseSignal } from "@/lib/marketing/types";
import type { Bias, CalendarEvent, NewsItem, PriceTick } from "@/types/market";

const replaceAsset = (template: string, asset: string) => template.replace("{asset}", asset);

function scenarioProbabilities(bias: Bias): [number, number, number] {
  if (bias === "bullish") return [54, 29, 17];
  if (bias === "bearish") return [52, 18, 30];
  return [58, 21, 21];
}

function makeNoise(prices: PriceTick[], news: NewsItem[], calendar: CalendarEvent[]): NoiseSignal[] {
  const priceSignals = prices.slice(0, 4).map((tick) => ({ id: `price-${tick.symbol}`, kind: "price" as const, label: `${tick.symbol} ${tick.changePct >= 0 ? "+" : ""}${tick.changePct.toFixed(2)}%`, meta: tick.price.toLocaleString("en-US"), intensity: Math.min(100, 45 + Math.round(Math.abs(tick.changePct) * 12)) }));
  const newsSignals = news.slice(0, 4).map((item, index) => ({ id: `news-${index}`, kind: "news" as const, label: item.headline, meta: `${item.source} · ${item.asset}`, intensity: item.confidence }));
  const macroSignals = calendar.slice(0, 3).map((item, index) => ({ id: `macro-${index}`, kind: "macro" as const, label: item.event, meta: `${item.time} · ${item.country}`, intensity: item.importance === "high" ? 92 : item.importance === "medium" ? 66 : 42 }));
  return [...priceSignals, ...newsSignals, ...macroSignals];
}

function makeBiasMarket(item: Awaited<ReturnType<typeof marketDataProvider.getBiasSummary>>[number], price: PriceTick, copy: MarketingDictionary, index: number): BiasMarketView {
  const confidence = Math.min(94, 71 + Math.round(Math.abs(price.changePct) * 4) + index * 2);
  const [base, upside, downside] = scenarioProbabilities(item.dayBias);
  const invalidationValue = item.dayBias === "bearish" ? price.price * 1.015 : price.price * 0.985;
  return {
    item, price, confidence,
    thesis: replaceAsset(copy.bias.baseTemplate, item.label),
    positiveFactors: copy.bias.positiveFactors,
    negativeFactors: copy.bias.negativeFactors,
    scenarios: [
      { label: copy.bias.base, probability: base, copy: replaceAsset(copy.bias.baseTemplate, item.label), tone: item.dayBias },
      { label: copy.bias.upside, probability: upside, copy: replaceAsset(copy.bias.upsideTemplate, item.label), tone: "bullish" },
      { label: copy.bias.downside, probability: downside, copy: replaceAsset(copy.bias.downsideTemplate, item.label), tone: "bearish" },
    ],
    invalidation: invalidationValue.toLocaleString("en-US", { maximumFractionDigits: 2 }),
  };
}

export async function getLandingData(copy: MarketingDictionary): Promise<LandingMarketData> {
  const [prices, news, calendar, bias] = await Promise.all([marketDataProvider.getPrices(), marketDataProvider.getNews(), marketDataProvider.getCalendar(), marketDataProvider.getBiasSummary()]);
  const chartSymbol = prices[0]?.symbol ?? "NQUSD";
  const candles = await marketDataProvider.getCandles(chartSymbol);
  const primaryEvent = calendar[0] ?? { time: "—", country: "US", event: "Market catalyst", importance: "medium", forecast: "—", prior: "—" };
  const fallbackPrice: PriceTick = prices[0] ?? { symbol: chartSymbol, label: chartSymbol, price: 0, changePct: 0, bias: "neutral" };
  return { prices, news, calendar, candles, noise: makeNoise(prices, news, calendar), biasMarkets: bias.map((item, index) => makeBiasMarket(item, prices.find((price) => price.symbol === item.symbol) ?? fallbackPrice, copy, index)), primaryEvent };
}
