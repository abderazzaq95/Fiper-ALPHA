import { ConfidenceBadge } from "@/components/common/confidence-badge";
import type { NewsItem } from "@/types/market";

export function NewsCard({
  item,
  impactLabel,
  biasLabel,
  confidenceLabel,
}: {
  item: NewsItem;
  impactLabel: string;
  biasLabel: string;
  confidenceLabel: string;
}) {
  return (
    <div className="news-card">
      <div>
        <div className="news-asset">{item.asset}</div>
        <div className="news-source">{item.source}</div>
      </div>
      <div>
        <div className="news-headline">{item.headline}</div>
        <div className="news-explanation">{item.explanation}</div>
      </div>
      <div className="news-tags">
        <span className="tag">
          <bdi>{impactLabel}</bdi>: <bdi>{item.impact}</bdi>
        </span>
        <span className={`tag ${item.bias}`}>
          <bdi>{biasLabel}</bdi>: <bdi>{item.bias}</bdi>
        </span>
        <ConfidenceBadge value={item.confidence} label={confidenceLabel} />
      </div>
    </div>
  );
}
