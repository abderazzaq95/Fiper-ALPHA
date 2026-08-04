import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { marketDataProvider } from "@/lib/data-providers";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { BiasCard } from "./bias-card";

export async function BiasOverview({ dict }: { dict: Dictionary }) {
  let items;
  try {
    items = await marketDataProvider.getBiasSummary();
  } catch {
    return <ErrorState title={dict.dashboard.error_title} description={dict.dashboard.error_desc} />;
  }

  if (items.length === 0) {
    return <EmptyState title={dict.dashboard.empty_generic_title} />;
  }

  return (
    <div className="bias-grid">
      {items.map((item) => (
        <BiasCard key={item.symbol} item={item} dict={dict} />
      ))}
    </div>
  );
}
