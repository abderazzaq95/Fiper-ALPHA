import { SentimentBadge } from "@/components/common/sentiment-badge";
import type { BiasSummaryItem } from "@/types/market";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export function BiasCard({ item, dict }: { item: BiasSummaryItem; dict: Dictionary }) {
  return (
    <div className="bias-card">
      <div className="bias-card-head">
        <span className="sym">{item.symbol}</span>
        <span className="label">{item.label}</span>
      </div>
      <div className="bias-card-row">
        <span className="bias-card-row-label">{dict.dashboard.bias_col_day}</span>
        <SentimentBadge bias={item.dayBias} label={item.dayBias.toUpperCase()} />
      </div>
      <div className="bias-card-row">
        <span className="bias-card-row-label">{dict.dashboard.bias_col_swing}</span>
        <SentimentBadge bias={item.swingBias} label={item.swingBias.toUpperCase()} />
      </div>
    </div>
  );
}
