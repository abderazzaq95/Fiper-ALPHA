import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export function getNavItems(dict: Dictionary) {
  return [
    { href: "#overview", label: dict.dashboard.nav_overview },
    { href: "#chart", label: dict.dashboard.nav_chart },
    { href: "#news", label: dict.dashboard.nav_news },
    { href: "#calendar", label: dict.dashboard.nav_calendar },
    { href: "#watchlist", label: dict.dashboard.nav_watchlist },
    { href: "#alerts", label: dict.dashboard.nav_alerts },
  ];
}
