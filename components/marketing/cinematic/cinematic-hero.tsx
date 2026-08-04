import { HeroRenderer } from "./hero-renderer";
import type { HeroMarketDatum, HeroNewsDatum } from "./types";
import { dirFor, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import type { NewsItem, PriceTick } from "@/types/market";

function toHeroMarkets(prices: PriceTick[]): HeroMarketDatum[] {
  return prices.map(({ symbol, label, price, changePct, bias }) => ({
    symbol,
    label,
    price,
    changePct,
    bias,
  }));
}

function toHeroNews(news: NewsItem[]): HeroNewsDatum[] {
  return news.map(
    ({ asset, source, headline, explanation, impact, sentiment, confidence }) => ({
      asset,
      source,
      headline,
      explanation,
      impact,
      sentiment,
      confidence,
    })
  );
}

export function CinematicHero({
  dict,
  locale,
  prices,
  news,
}: {
  dict: Dictionary;
  locale: Locale;
  prices: PriceTick[];
  news: NewsItem[];
}) {
  return (
    <HeroRenderer
      mode="procedural"
      locale={locale}
      direction={dirFor(locale)}
      heroCopy={dict.hero}
      copy={dict.cinematic}
      markets={toHeroMarkets(prices)}
      news={toHeroNews(news)}
    />
  );
}

