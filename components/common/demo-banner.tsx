import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export function DemoBanner({ dict }: { dict: Dictionary }) {
  return <div className="demo-banner">{dict.dashboard_link.label}</div>;
}
