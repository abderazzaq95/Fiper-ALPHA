import { AiInterpretationSection } from "@/components/marketing/sections/ai-interpretation-section";
import { BiasEngineShowcase } from "@/components/marketing/sections/bias-engine-showcase";
import { CinematicHero } from "@/components/marketing/cinematic/cinematic-hero";
import { ComparisonSection } from "@/components/marketing/sections/comparison-section";
import { DashboardReveal } from "@/components/marketing/sections/dashboard-reveal";
import { FeatureUniverse } from "@/components/marketing/sections/feature-universe";
import { FinalCta } from "@/components/marketing/sections/final-cta";
import { LiveNewsStream } from "@/components/marketing/sections/live-news-stream";
import { MarketNoiseSection } from "@/components/marketing/sections/market-noise-section";
import { PricingSection } from "@/components/marketing/sections/pricing-section";
import { RawToContextSection } from "@/components/marketing/sections/raw-to-context-section";
import { SystemPipelineSection } from "@/components/marketing/sections/system-pipeline-section";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLandingData } from "@/lib/marketing/get-landing-data";
import { getMarketingDictionary } from "@/lib/marketing/dictionaries";

export default async function MarketingHomePage() {
  const { locale, dict } = await getDictionary();
  const copy = getMarketingDictionary(locale);
  const data = await getLandingData(copy);
  const leadNews = data.news[0];

  return (
    <main>
      <CinematicHero dict={dict} locale={locale} prices={data.prices} news={data.news} />
      <MarketNoiseSection copy={copy} signals={data.noise} />
      {leadNews ? <AiInterpretationSection copy={copy} event={data.primaryEvent} news={leadNews} prices={data.prices} /> : null}
      <RawToContextSection copy={copy} event={data.primaryEvent} prices={data.prices} candles={data.candles} />
      <LiveNewsStream copy={copy} news={data.news} />
      <BiasEngineShowcase copy={copy} markets={data.biasMarkets} />
      <SystemPipelineSection copy={copy} />
      <DashboardReveal copy={copy} dict={dict} prices={data.prices} bias={data.biasMarkets.map((market) => market.item)} news={data.news} candles={data.candles} />
      <FeatureUniverse copy={copy} />
      <ComparisonSection copy={copy} />
      <PricingSection copy={copy} />
      <FinalCta copy={copy} />
    </main>
  );
}
