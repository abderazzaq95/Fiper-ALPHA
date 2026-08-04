import Link from "next/link";
import { LanguageToggle } from "@/components/ui/language-toggle";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { MobileNavToggle } from "./mobile-navigation";

export function DashboardHeader({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <header className="dashboard-header">
      <div className="dashboard-header-row">
        <MobileNavToggle />
        <div>
          <div className="eyebrow">{dict.dashboard.eyebrow}</div>
          <h1>{dict.dashboard.title}</h1>
        </div>
        <div className="dashboard-header-actions">
          <LanguageToggle locale={locale} />
          <Link className="back-link" href="/">
            {dict.dashboard.back}
          </Link>
        </div>
      </div>
    </header>
  );
}
