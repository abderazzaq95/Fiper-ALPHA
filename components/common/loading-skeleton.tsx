type SkeletonVariant = "cards" | "rows" | "chart";

export function LoadingSkeleton({
  variant = "rows",
  count = 3,
}: {
  variant?: SkeletonVariant;
  count?: number;
}) {
  if (variant === "chart") {
    return (
      <div className="skeleton skeleton-chart" role="status" aria-label="Loading chart" />
    );
  }

  return (
    <div
      className={`skeleton-group skeleton-${variant}`}
      role="status"
      aria-label="Loading"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div className="skeleton" key={i} />
      ))}
    </div>
  );
}
