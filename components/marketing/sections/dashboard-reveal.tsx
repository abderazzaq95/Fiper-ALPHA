import Link from "next/link";
import { BiasCard } from "@/components/bias/bias-card";
import { MarketCard } from "@/components/market/market-card";
import { NewsCard } from "@/components/news/news-card";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import type { MarketingDictionary } from "@/lib/marketing/dictionaries";
import type { BiasSummaryItem, Candle, NewsItem, PriceTick } from "@/types/market";

function CandlePreview({ candles }: { candles: Candle[] }) {
  const data = candles.slice(-34); if (!data.length) return <div className="product-chart-empty" />;
  const min = Math.min(...data.map((item) => item.low)); const max = Math.max(...data.map((item) => item.high)); const range = max - min || 1;
  return <svg className="product-chart-svg" viewBox="0 0 680 250" role="img" aria-label="Recent candlestick market structure"><g className="chart-grid">{[1,2,3,4].map((line) => <line key={line} x1="0" x2="680" y1={line * 50} y2={line * 50} />)}</g>{data.map((item,index) => { const x=14+index*(650/Math.max(1,data.length-1)); const y=(value:number)=>225-((value-min)/range)*200; const up=item.close>=item.open; return <g key={item.time} className={up?"candle-up":"candle-down"}><line x1={x} x2={x} y1={y(item.high)} y2={y(item.low)} /><rect x={x-4} y={Math.min(y(item.open),y(item.close))} width="8" height={Math.max(2,Math.abs(y(item.open)-y(item.close)))} /></g>;})}</svg>;
}

export function DashboardReveal({ copy, dict, prices, bias, news, candles }: { copy: MarketingDictionary; dict: Dictionary; prices: PriceTick[]; bias: BiasSummaryItem[]; news: NewsItem[]; candles: Candle[] }) {
  const leadNews=news[0];
  return <section className="phase-section dashboard-reveal-section" id="product" aria-labelledby="dashboard-reveal-title"><div className="phase-shell"><header className="phase-heading split-heading"><div><p className="phase-eyebrow">{copy.dashboard.eyebrow}</p><h2 id="dashboard-reveal-title">{copy.dashboard.title}</h2></div><div><p>{copy.dashboard.body}</p><Link className="text-link" href="/dashboard">{copy.dashboard.open}<span aria-hidden="true"> ↗</span></Link></div></header><div className="product-frame"><div className="product-frame-bar"><div><i/><i/><i/></div><span>{copy.dashboard.kicker}</span><b>LIVE / 08:42:16</b></div><div className="product-ticker">{prices.slice(0,4).map((tick)=><MarketCard tick={tick} key={tick.symbol}/>)}</div><div className="product-workspace"><article className="product-chart"><header><span>{prices[0]?.symbol}</span><strong>{copy.dashboard.chart}</strong></header><CandlePreview candles={candles}/></article><aside className="product-bias"><h3>{copy.dashboard.bias}</h3>{bias.slice(0,2).map((item)=><BiasCard item={item} dict={dict} key={item.symbol}/>)}</aside>{leadNews?<div className="product-news"><h3>{copy.dashboard.news}</h3><NewsCard item={leadNews} impactLabel={dict.news.impact} biasLabel={dict.news.bias} confidenceLabel={dict.dashboard.confidence_label}/></div>:null}</div></div></div></section>;
}
