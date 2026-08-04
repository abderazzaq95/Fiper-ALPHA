import { Suspense } from "react";
import { AlertsPreview } from "@/components/alerts/alerts-preview";
import { BiasOverview } from "@/components/bias/bias-overview";
import { EconomicCalendarPreview } from "@/components/calendar/economic-calendar-preview";
import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { LoadingSkeleton } from "@/components/common/loading-skeleton";
import { MarketCard } from "@/components/market/market-card";
import { MarketChart } from "@/components/market/market-chart";
import { NewsFeed } from "@/components/news/news-feed";
import { WatchlistTable } from "@/components/watchlist/watchlist-table";
import { marketDataProvider } from "@/lib/data-providers";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Candle } from "@/types/market";

async function MarketOverviewSection({ dict }: { dict: Dictionary }) {
  let prices;
  try {
    prices = await marketDataProvider.getPrices();
  } catch {
    return (
      <ErrorState title={dict.dashboard.error_title} description={dict.dashboard.error_desc} />
    );
  }

  if (prices.length === 0) {
    return <EmptyState title={dict.dashboard.empty_generic_title} />;
  }

  return (
    <div className="ticker-cards">
      {prices.map((tick) => (
        <MarketCard key={tick.symbol} tick={tick} />
      ))}
    </div>
  );
}

async function MarketChartSection({ dict }: { dict: Dictionary }) {
  let prices;
  try {
    prices = await marketDataProvider.getPrices();
  } catch {
    return (
      <ErrorState title={dict.dashboard.error_title} description={dict.dashboard.error_desc} />
    );
  }

  const assets = prices.map((p) => ({ symbol: p.symbol, label: p.label }));
  const entries = await Promise.all(
    assets.map(async (a) => [a.symbol, await marketDataProvider.getCandles(a.symbol)] as const)
  );
  const candlesBySymbol: Record<string, Candle[]> = Object.fromEntries(entries);

  return (
    <MarketChart
      assets={assets}
      candlesBySymbol={candlesBySymbol}
      selectLabel={dict.dashboard.chart_select_label}
    />
  );
}

export default async function DashboardPage() {
  const { dict } = await getDictionary();

  return (
    <main className="dashboard-content">
      <section id="overview" className="dash-section">
        <div className="wrap-fluid">
          <h2>{dict.dashboard.market_overview_title}</h2>
          <Suspense fallback={<LoadingSkeleton variant="cards" count={4} />}>
            <MarketOverviewSection dict={dict} />
          </Suspense>
        </div>
      </section>

      <section id="chart" className="dash-section">
        <div className="wrap-fluid">
          <h2>{dict.dashboard.chart_title}</h2>
          <Suspense fallback={<LoadingSkeleton variant="chart" />}>
            <MarketChartSection dict={dict} />
          </Suspense>
        </div>
      </section>

      <section className="dash-section">
        <div className="wrap-fluid">
          <h2>{dict.dashboard.bias_title}</h2>
          <Suspense fallback={<LoadingSkeleton variant="cards" count={4} />}>
            <BiasOverview dict={dict} />
          </Suspense>
        </div>
      </section>

      <section id="news" className="dash-section">
        <div className="wrap-fluid">
          <h2>{dict.dashboard.news_title}</h2>
          <Suspense fallback={<LoadingSkeleton variant="rows" count={3} />}>
            <NewsFeed dict={dict} />
          </Suspense>
        </div>
      </section>

      <section id="calendar" className="dash-section">
        <div className="wrap-fluid">
          <h2>{dict.dashboard.calendar_title}</h2>
          <Suspense fallback={<LoadingSkeleton variant="rows" count={5} />}>
            <EconomicCalendarPreview dict={dict} />
          </Suspense>
        </div>
      </section>

      <section id="watchlist" className="dash-section">
        <div className="wrap-fluid">
          <h2>{dict.dashboard.watchlist_title}</h2>
          <Suspense fallback={<LoadingSkeleton variant="rows" count={3} />}>
            <WatchlistTable dict={dict} />
          </Suspense>
        </div>
      </section>

      <section id="alerts" className="dash-section">
        <div className="wrap-fluid">
          <h2>{dict.dashboard.alerts_title}</h2>
          <Suspense fallback={<LoadingSkeleton variant="rows" count={2} />}>
            <AlertsPreview dict={dict} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
