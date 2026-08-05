import Link from "next/link";
import type { CSSProperties } from "react";
import type { MarketingDictionary } from "@/lib/marketing/dictionaries";
import type { BiasMarketView } from "@/lib/marketing/types";
import type { Candle, NewsItem, PriceTick } from "@/types/market";

type VariableStyle = CSSProperties & Record<`--${string}`, string | number>;

function ProductTheatreChart({ candles }: { candles: Candle[] }) {
  const data = candles.slice(-30);
  if (!data.length) return <div className="theatre-chart-empty" />;

  const min = Math.min(...data.map((item) => item.low));
  const max = Math.max(...data.map((item) => item.high));
  const range = max - min || 1;
  const width = 780;
  const height = 340;
  const plotTop = 34;
  const plotBottom = 292;
  const x = (index: number) => 18 + index * ((width - 52) / Math.max(1, data.length - 1));
  const y = (value: number) => plotBottom - ((value - min) / range) * (plotBottom - plotTop);
  const target = data.at(-1)?.close ?? max;
  const catalystIndex = Math.max(2, data.length - 8);

  return (
    <svg className="theatre-chart-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Animated market reaction candlestick chart">
      <g className="theatre-grid">
        {[0, 1, 2, 3, 4].map((line) => <line key={`h-${line}`} x1="0" x2={width} y1={45 + line * 58} y2={45 + line * 58} />)}
        {[1, 2, 3, 4, 5, 6].map((line) => <line key={`v-${line}`} x1={line * 112} x2={line * 112} y1="0" y2={height} />)}
      </g>
      <line className="theatre-target-line" x1="0" x2={width} y1={y(target)} y2={y(target)} />
      <text className="theatre-target-label" x="16" y={Math.max(16, y(target) - 10)}>FIPER TARGET / {target.toFixed(2)}</text>
      <line className="theatre-catalyst-line" x1={x(catalystIndex)} x2={x(catalystIndex)} y1="22" y2={plotBottom} />
      <text className="theatre-catalyst-label" x={Math.min(width - 130, x(catalystIndex) + 8)} y="24">CATALYST DETECTED</text>
      <g className="theatre-volume">
        {data.map((item, index) => {
          const body = Math.abs(item.close - item.open) / range;
          const barHeight = 8 + body * 70;
          return <rect key={`volume-${item.time}`} className={item.close >= item.open ? "up" : "down"} x={x(index) - 4} y={plotBottom + 11} width="8" height={barHeight} />;
        })}
      </g>
      <g className="theatre-candles">
        {data.map((item, index) => {
          const rising = item.close >= item.open;
          const candleStyle = { "--candle-delay": `${index * 34}ms` } as VariableStyle;
          return (
            <g key={item.time} className={rising ? "candle-up" : "candle-down"} style={candleStyle}>
              <line x1={x(index)} x2={x(index)} y1={y(item.high)} y2={y(item.low)} />
              <rect x={x(index) - 5} y={Math.min(y(item.open), y(item.close))} width="10" height={Math.max(3, Math.abs(y(item.open) - y(item.close)))} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function ProductTheatreSection({
  copy,
  prices,
  news,
  candles,
  markets,
}: {
  copy: MarketingDictionary;
  prices: PriceTick[];
  news: NewsItem[];
  candles: Candle[];
  markets: BiasMarketView[];
}) {
  const lead = news[0];
  const primary = prices[0];
  const confidence = lead?.confidence ?? markets[0]?.confidence ?? 82;

  return (
    <section className="phase-section product-theatre-section" id="product-theatre" aria-labelledby="product-theatre-title">
      <div className="phase-shell product-theatre-layout">
        <header className="product-theatre-copy">
          <p className="phase-eyebrow">{copy.dashboard.eyebrow}</p>
          <h2 id="product-theatre-title">{copy.dashboard.title}</h2>
          <p>{copy.dashboard.body}</p>
          <div className="product-theatre-actions">
            <Link className="btn btn-primary" href="/dashboard">{copy.dashboard.open}<span aria-hidden="true"> →</span></Link>
            <span><i aria-hidden="true" /> {copy.dashboard.kicker}</span>
          </div>
        </header>

        <div className="product-theatre-browser">
          <div className="theatre-browser-bar">
            <div className="theatre-window-controls" aria-hidden="true"><i /><i /><i /></div>
            <span className="theatre-address"><i aria-hidden="true" /> alpha.fiper.me / intelligence</span>
            <b>LIVE</b>
          </div>
          <div className="theatre-market-tabs" aria-label="Live markets">
            {prices.slice(0, 6).map((tick, index) => (
              <div className={index === 0 ? "active" : undefined} key={tick.symbol}>
                <span>{tick.symbol}</span>
                <strong>{tick.price.toLocaleString("en-US", { maximumFractionDigits: 2 })}</strong>
                <small className={tick.changePct >= 0 ? "up" : "down"}>{tick.changePct >= 0 ? "+" : ""}{tick.changePct.toFixed(2)}%</small>
              </div>
            ))}
          </div>
          <div className="theatre-intelligence-head">
            <div>
              <span>FIPER / MARKET BRIEF</span>
              <h3>{lead?.headline ?? copy.dashboard.chart}</h3>
            </div>
            <div className="theatre-bias-pills">
              <span>{copy.shared.intraday}<b>{markets[0]?.item.dayBias ?? primary?.bias}</b></span>
              <span>{copy.shared.swing}<b>{markets[0]?.item.swingBias ?? primary?.bias}</b></span>
            </div>
          </div>
          <div className="theatre-stage">
            <figure className="theatre-chart">
              <ProductTheatreChart candles={candles} />
              <figcaption><span>{primary?.symbol}</span><b>{copy.dashboard.chart}</b><small>{copy.shared.confidence} {confidence}%</small></figcaption>
            </figure>
            <aside className="theatre-alert-stack" aria-label={copy.dashboard.news}>
              {news.slice(0, 2).map((item) => (
                <article key={item.headline} className={`theatre-alert ${item.impact}`}>
                  <header><b>{item.impact} IMPACT</b><time>JUST NOW</time></header>
                  <p>{item.headline}</p>
                </article>
              ))}
              <article className="theatre-resolution">
                <i aria-hidden="true">✓</i>
                <div><span>FIPER TARGET REACHED</span><strong>{primary?.price.toLocaleString("en-US", { maximumFractionDigits: 2 })}</strong></div>
                <b>{primary?.changePct && primary.changePct >= 0 ? "+" : ""}{primary?.changePct.toFixed(2)}%</b>
              </article>
            </aside>
          </div>
          <div className="theatre-status-line"><span>NEWS INGESTED</span><span>IMPACT MAPPED</span><span>SCENARIO RESOLVED</span></div>
        </div>
      </div>
    </section>
  );
}
