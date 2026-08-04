import { SentimentBadge } from "@/components/common/sentiment-badge";
import type { PriceTick } from "@/types/market";

export function MarketCard({ tick }: { tick: PriceTick }) {
  const dir = tick.changePct > 0 ? "up" : tick.changePct < 0 ? "down" : "flat";
  const arrow = tick.changePct > 0 ? "▲" : tick.changePct < 0 ? "▼" : "•";

  return (
    <div className="ticker-card">
      <div className="sym">{tick.symbol}</div>
      <div className="label">{tick.label}</div>
      <div className="px">{tick.price.toLocaleString("en-US")}</div>
      <div className={`chg ${dir}`}>
        {arrow} {Math.abs(tick.changePct).toFixed(2)}%
      </div>
      <SentimentBadge bias={tick.bias} label={tick.bias.toUpperCase()} />
    </div>
  );
}
