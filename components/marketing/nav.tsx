import Link from "next/link";
import { LanguageToggle } from "@/components/ui/language-toggle";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import type { Locale } from "@/lib/i18n/config";

export function Nav({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <nav className="nav cinematic-nav" aria-label="Primary navigation">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Fiper Alpha home">
          <span className="mark" aria-hidden="true">α</span>
          <span>Fiper Alpha</span>
        </Link>
        <div className="nav-links">
          <Link href="#news">{dict.nav.features}</Link>
          <Link href="#how">{dict.nav.how}</Link>
          <Link href="#pricing">{dict.nav.pricing}</Link>
          <Link href="/dashboard">{dict.nav.dashboard}</Link>
        </div>
        <div className="nav-actions">
          <LanguageToggle locale={locale} />
          <Link className="btn btn-primary nav-cta" href="#problem">
            {dict.nav.cta}
          </Link>
        </div>
      </div>
    </nav>
  );
}

