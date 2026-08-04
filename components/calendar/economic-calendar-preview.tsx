import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { marketDataProvider } from "@/lib/data-providers";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { EconomicEventCard } from "./economic-event-card";

export async function EconomicCalendarPreview({ dict }: { dict: Dictionary }) {
  let events;
  try {
    events = await marketDataProvider.getCalendar();
  } catch {
    return <ErrorState title={dict.dashboard.error_title} description={dict.dashboard.error_desc} />;
  }

  if (events.length === 0) {
    return <EmptyState title={dict.dashboard.empty_generic_title} />;
  }

  return (
    <div className="card-panel">
      <table className="data-table">
        <thead>
          <tr>
            <th>{dict.dashboard.cal_col_time}</th>
            <th>{dict.dashboard.cal_col_country}</th>
            <th>{dict.dashboard.cal_col_event}</th>
            <th>{dict.dashboard.cal_col_importance}</th>
            <th>{dict.dashboard.cal_col_forecast}</th>
            <th>{dict.dashboard.cal_col_prior}</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <EconomicEventCard key={`${event.time}-${event.event}`} event={event} dict={dict} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
