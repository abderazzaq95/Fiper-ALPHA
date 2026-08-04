import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { marketDataProvider } from "@/lib/data-providers";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { NewsCard } from "./news-card";

export async function NewsFeed({ dict }: { dict: Dictionary }) {
  let news;
  try {
    news = await marketDataProvider.getNews();
  } catch {
    return <ErrorState title={dict.dashboard.error_title} description={dict.dashboard.error_desc} />;
  }

  if (news.length === 0) {
    return <EmptyState title={dict.dashboard.empty_generic_title} />;
  }

  return (
    <div className="news-grid">
      {news.map((item) => (
        <NewsCard
          key={`${item.asset}-${item.headline}`}
          item={item}
          impactLabel={dict.news.impact}
          biasLabel={dict.news.bias}
          confidenceLabel={dict.dashboard.confidence_label}
        />
      ))}
    </div>
  );
}
