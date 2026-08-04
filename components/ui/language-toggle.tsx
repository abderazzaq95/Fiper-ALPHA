"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { localeCookieName, type Locale } from "@/lib/i18n/config";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function LanguageToggle({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function setLocale(next: Locale) {
    if (next === locale) return;
    document.cookie = `${localeCookieName}=${next}; path=/; max-age=${ONE_YEAR_SECONDS}`;
    startTransition(() => router.refresh());
  }

  return (
    <div className="lang-toggle" aria-busy={isPending} data-pending={isPending || undefined}>
      <button
        type="button"
        className={locale === "en" ? "active" : undefined}
        onClick={() => setLocale("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={locale === "ar" ? "active" : undefined}
        onClick={() => setLocale("ar")}
      >
        ع
      </button>
    </div>
  );
}
