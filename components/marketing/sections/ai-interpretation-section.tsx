import type { CSSProperties } from "react";
import type { MarketingDictionary } from "@/lib/marketing/dictionaries";
import type { CalendarEvent, Candle, NewsItem, PriceTick } from "@/types/market";

type VariableStyle = CSSProperties & Record<`--${string}`, string | number>;

function ImpactChart({ candles, symbol, headline }: { candles: Candle[]; symbol: string; headline: string }) {
  const data = candles.slice(-34);
  if (!data.length) return null;
  const min = Math.min(...data.map((item) => item.low));
  const max = Math.max(...data.map((item) => item.high));
  const range = max - min || 1;
  const catalystIndex = Math.max(3, data.length - 11);
  const x = (index: number) => 28 + index * (830 / Math.max(1, data.length - 1));
  const y = (value: number) => 264 - ((value - min) / range) * 214;
  const last = data.at(-1)?.close ?? max;

  return (
    <figure className="impact-chart-stage">
      <figcaption><span>{symbol} / EVENT REACTION</span><strong>{headline}</strong><b>{last.toLocaleString("en-US", { maximumFractionDigits: 2 })}</b></figcaption>
      <svg viewBox="0 0 900 310" role="img" aria-label={`${symbol} price reaction after the detected event`}>
        <g className="impact-chart-grid">{[1,2,3,4].map((line) => <line key={line} x1="0" x2="900" y1={line * 62} y2={line * 62} />)}</g>
        <line className="impact-event-marker" x1={x(catalystIndex)} x2={x(catalystIndex)} y1="18" y2="282" />
        <text className="impact-event-label" x={Math.min(720, x(catalystIndex) + 9)} y="29">FIPER / HEADLINE</text>
        <line className="impact-price-line" x1="0" x2="900" y1={y(last)} y2={y(last)} />
        {data.map((item, index) => {
          const rising = item.close >= item.open;
          return <g key={item.time} className={rising ? "impact-candle-up" : "impact-candle-down"} style={{ "--impact-delay": `${index * 28}ms` } as VariableStyle}><line x1={x(index)} x2={x(index)} y1={y(item.high)} y2={y(item.low)} /><rect x={x(index)-4} y={Math.min(y(item.open),y(item.close))} width="8" height={Math.max(3,Math.abs(y(item.open)-y(item.close)))} /></g>;
        })}
      </svg>
      <div className="impact-chart-callout callout-headline"><i /><span>01</span><p>Headline connected to the precise market reaction</p></div>
      <div className="impact-chart-callout callout-context"><i /><span>02</span><p>Price movement mapped to confidence and time horizon</p></div>
    </figure>
  );
}

export function AiInterpretationSection({ copy, event, news, prices, candles }: { copy: MarketingDictionary; event: CalendarEvent; news: NewsItem; prices: PriceTick[]; candles: Candle[] }) {
  const affected = prices.slice(0, 4);
  return (
    <section className="phase-section interpretation-section" id="intelligence" aria-labelledby="interpretation-title">
      <div className="phase-shell">
        <header className="phase-heading phase-heading-centered"><p className="phase-eyebrow">{copy.interpretation.eyebrow}</p><h2 id="interpretation-title">{copy.interpretation.title}</h2><p>{copy.interpretation.body}</p></header>
        <div className="interpretation-stage">
          <article className="event-node"><span className="node-label">{copy.interpretation.event}</span><time>{event.time}</time><strong>{event.event}</strong><div><span>{event.country}</span><span className={`impact-dot ${event.importance}`}>{event.importance}</span></div></article>
          <div className="interpretation-beam" aria-hidden="true"><i /><i /><i /></div>
          <article className="reasoning-node"><div className="reasoning-orbit" aria-hidden="true"><span /><span /><span /></div><span className="node-label">{copy.interpretation.reasoning}</span><strong>{news.headline}</strong><p>{news.explanation}</p><dl><div><dt>{copy.shared.sentiment}</dt><dd>{news.sentiment}</dd></div><div><dt>{copy.shared.confidence}</dt><dd className="count-up" data-count={news.confidence} data-suffix="%">{news.confidence}%</dd></div><div><dt>{copy.shared.horizon}</dt><dd>{copy.shared.intraday}</dd></div></dl></article>
          <div className="impact-constellation" aria-label={copy.interpretation.affected}><span className="node-label">{copy.interpretation.affected}</span>{affected.map((tick,index)=><div className={`impact-asset ${tick.bias}`} key={tick.symbol} style={{"--asset-index":index} as VariableStyle}><span>{tick.symbol}</span><strong>{tick.changePct>=0?"+":""}{tick.changePct.toFixed(2)}%</strong></div>)}</div>
          <div className="transmission-line"><span>{copy.interpretation.now}</span><span>{copy.interpretation.minutes}</span><span>{copy.interpretation.session}</span></div>
        </div>
        <ImpactChart candles={candles} symbol={prices[0]?.symbol ?? news.asset} headline={news.headline} />
      </div>
    </section>
  );
}
