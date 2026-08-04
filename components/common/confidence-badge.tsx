export function ConfidenceBadge({ value, label }: { value: number; label: string }) {
  const tier = value >= 75 ? "high" : value >= 50 ? "medium" : "low";
  return (
    <span className={`confidence-badge confidence-${tier}`} title={`${label}: ${value}/100`}>
      <bdi>{label}</bdi>: {value}%
    </span>
  );
}
