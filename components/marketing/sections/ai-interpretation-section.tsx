import type { MarketingDictionary } from "@/lib/marketing/dictionaries";
import type { CalendarEvent, NewsItem, PriceTick } from "@/types/market";

export function AiInterpretationSection({ copy, event, news, prices }: { copy: MarketingDictionary; event: CalendarEvent; news: NewsItem; prices: PriceTick[] }) {
  const affected = prices.slice(0, 4);
  return (
    <section className="phase-section interpretation-section" id="intelligence" aria-labelledby="interpretation-title">
      <div className="phase-shell">
        <header className="phase-heading phase-heading-centered">
          <p className="phase-eyebrow">{copy.interpretation.eyebrow}</p>
          <h2 id="interpretation-title">{copy.interpretation.title}</h2>
          <p>{copy.interpretation.body}</p>
        </header>
        <div className="interpretation-stage">
          <article className="event-node">
            <span className="node-label">{copy.interpretation.event}</span>
            <time>{event.time}</time>
            <strong>{event.event}</strong>
            <div><span>{event.country}</span><span className={`impact-dot ${event.importance}`}>{event.importance}</span></div>
          </article>
          <div className="interpretation-beam" aria-hidden="true"><i /><i /><i /></div>
          <article className="reasoning-node">
            <div className="reasoning-orbit" aria-hidden="true"><span /><span /><span /></div>
            <span className="node-label">{copy.interpretation.reasoning}</span>
            <strong>{news.headline}</strong>
            <p>{news.explanation}</p>
            <dl>
              <div><dt>{copy.shared.sentiment}</dt><dd>{news.sentiment}</dd></div>
              <div><dt>{copy.shared.confidence}</dt><dd>{news.confidence}%</dd></div>
              <div><dt>{copy.shared.horizon}</dt><dd>{copy.shared.intraday}</dd></div>
            </dl>
          </article>
          <div className="impact-constellation" aria-label={copy.interpretation.affected}>
            <span className="node-label">{copy.interpretation.affected}</span>
            {affected.map((tick, index) => (
              <div className={`impact-asset ${tick.bias}`} key={tick.symbol} style={{ "--asset-index": index } as React.CSSProperties}>
                <span>{tick.symbol}</span><strong>{tick.changePct >= 0 ? "+" : ""}{tick.changePct.toFixed(2)}%</strong>
              </div>
            ))}
          </div>
          <div className="transmission-line">
            <span>{copy.interpretation.now}</span><span>{copy.interpretation.minutes}</span><span>{copy.interpretation.session}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
