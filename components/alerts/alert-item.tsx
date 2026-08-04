import type { Alert } from "@/types/market";

const SEVERITY_LABEL: Record<Alert["severity"], string> = {
  high: "HIGH",
  medium: "MED",
  low: "LOW",
};

export function AlertItem({ alert }: { alert: Alert }) {
  return (
    <div className={`alert-item alert-${alert.severity}`}>
      <span className="alert-severity">{SEVERITY_LABEL[alert.severity]}</span>
      <div>
        <div className="alert-symbol">{alert.symbol}</div>
        <div className="alert-message">{alert.message}</div>
      </div>
      <span className="alert-time">
        {new Date(alert.createdAt).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    </div>
  );
}
