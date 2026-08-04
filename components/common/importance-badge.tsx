import type { Impact } from "@/types/market";

export function ImportanceBadge({ importance, label }: { importance: Impact; label: string }) {
  return <span className={`imp ${importance}`}>{label}</span>;
}
