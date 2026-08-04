import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { SentimentBadge } from "@/components/common/sentiment-badge";
import { marketDataProvider } from "@/lib/data-providers";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export async function WatchlistTable({ dict }: { dict: Dictionary }) {
  let items;
  try {
    items = await marketDataProvider.getWatchlist();
  } catch {
    return <ErrorState title={dict.dashboard.error_title} description={dict.dashboard.error_desc} />;
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title={dict.dashboard.empty_watchlist_title}
        description={dict.dashboard.empty_watchlist_desc}
      />
    );
  }

  return (
    <div className="card-panel">
      <table className="data-table">
        <thead>
          <tr>
            <th>{dict.dashboard.watchlist_col_asset}</th>
            <th>{dict.dashboard.watchlist_col_price}</th>
            <th>{dict.dashboard.watchlist_col_change}</th>
            <th>{dict.dashboard.watchlist_added}</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const dir = item.changePct > 0 ? "up" : item.changePct < 0 ? "down" : "flat";
            const arrow = item.changePct > 0 ? "▲" : item.changePct < 0 ? "▼" : "•";
            return (
              <tr key={item.symbol}>
                <td className="strong">
                  {item.symbol} <span className="ink-faint">— {item.label}</span>{" "}
                  <SentimentBadge bias={item.bias} label={item.bias.toUpperCase()} />
                </td>
                <td>{item.price.toLocaleString("en-US")}</td>
                <td>
                  <span className={`chg ${dir}`}>
                    {arrow} {Math.abs(item.changePct).toFixed(2)}%
                  </span>
                </td>
                <td className="ink-faint">
                  {new Date(item.addedAt).toLocaleDateString("en-US")}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
