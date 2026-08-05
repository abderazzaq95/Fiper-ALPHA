import { Nav } from "@/components/marketing/nav";
import { CinematicFooter } from "@/components/marketing/sections/cinematic-footer";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getMarketingDictionary } from "@/lib/marketing/dictionaries";
import "@/components/marketing/cinematic/cinematic.css";
import "@/components/marketing/sections/landing-sections.css";
import "@/components/marketing/sections/flagship-experience.css";
import "@/components/marketing/sections/product-scenes.css";

export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
  const { locale, dict } = await getDictionary();
  const copy = getMarketingDictionary(locale);
  return <><Nav dict={dict} locale={locale} />{children}<CinematicFooter copy={copy} /></>;
}
