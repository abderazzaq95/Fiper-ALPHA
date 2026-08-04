import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { marketDataProvider } from "@/lib/data-providers";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { AlertItem } from "./alert-item";

export async function AlertsPreview({ dict }: { dict: Dictionary }) {
  let alerts;
  try {
    alerts = await marketDataProvider.getAlerts();
  } catch {
    return <ErrorState title={dict.dashboard.error_title} description={dict.dashboard.error_desc} />;
  }

  if (alerts.length === 0) {
    return (
      <EmptyState
        title={dict.dashboard.empty_alerts_title}
        description={dict.dashboard.empty_alerts_desc}
      />
    );
  }

  return (
    <div className="alerts-list">
      {alerts.map((alert) => (
        <AlertItem key={alert.id} alert={alert} />
      ))}
    </div>
  );
}
