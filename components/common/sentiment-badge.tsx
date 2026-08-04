import type { Bias } from "@/types/market";

export function SentimentBadge({ bias, label }: { bias: Bias; label: string }) {
  return <span className={`bias-pill ${bias}`}>{label}</span>;
}
