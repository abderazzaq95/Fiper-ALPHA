import { ImportanceBadge } from "@/components/common/importance-badge";
import type { CalendarEvent } from "@/types/market";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export function EconomicEventCard({
  event,
  dict,
}: {
  event: CalendarEvent;
  dict: Dictionary;
}) {
  const importanceLabel = dict.dashboard[`importance_${event.importance}`];

  return (
    <tr>
      <td>{event.time}</td>
      <td>{event.country}</td>
      <td className="strong">{event.event}</td>
      <td>
        <ImportanceBadge importance={event.importance} label={importanceLabel} />
      </td>
      <td>{event.forecast}</td>
      <td>{event.prior}</td>
    </tr>
  );
}
