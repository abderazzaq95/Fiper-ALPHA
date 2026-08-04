"use client";

import { useState } from "react";
import type { MarketingDictionary } from "@/lib/marketing/dictionaries";
import type { CalendarEvent, Candle, PriceTick } from "@/types/market";

function ContextTrace({ candles }: { candles: Candle[] }) {
  const data = candles.slice(-28);
  if (!data.length) return null;
  const min = Math.min(...data.map((item) => item.low));
  const max = Math.max(...data.map((item) => item.high));
  const range = max - min || 1;
  const points = data.map((item, index) => `${(index / Math.max(1, data.length - 1)) * 100},${82 - ((item.close - min) / range) * 64}`).join(" ");
  return <svg className="context-trace" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 82 H100" /><polyline points={points} /></svg>;
}

export function RawToContextSection({ copy, event, prices, candles }: { copy: MarketingDictionary; event: CalendarEvent; prices: PriceTick[]; candles: Candle[] }) {
  const [depth, setDepth] = useState(76);
  const actual = event.forecast === "—" ? event.prior : event.forecast;
  const primary = prices[0];
  return (
    <section className="phase-section context-section" id="context" aria-labelledby="context-title">
      <div className="phase-shell">
        <header className="phase-heading split-heading">
          <div><p className="phase-eyebrow">{copy.context.eyebrow}</p><h2 id="context-title">{copy.context.title}</h2></div>
          <p>{copy.context.body}</p>
        </header>
        <div className="context-comparison" style={{ "--context-depth": `${depth}%` } as React.CSSProperties}>
          <article className="raw-panel">
            <span className="panel-index">RAW / 001</span>
            <h3>{copy.context.before}</h3>
            <strong className="raw-event">{event.event}</strong>
            <dl>
              <div><dt>{copy.context.actual}</dt><dd>{actual}</dd></div>
              <div><dt>{copy.context.forecast}</dt><dd>{event.forecast}</dd></div>
              <div><dt>{copy.context.previous}</dt><dd>{event.prior}</dd></div>
            </dl>
            <div className="raw-bars" aria-hidden="true"><span /><span /><span /><span /><span /></div>
          </article>
          <div className="context-transform" aria-hidden="true"><span>AI</span><i /></div>
          <article className="resolved-panel">
            <span className="panel-index">FIPER / CONTEXT</span>
            <h3>{copy.context.after}</h3>
            <p>{copy.context.summary}</p>
            <ContextTrace candles={candles} />
            <dl>
              <div><dt>{copy.context.surprise}</dt><dd className="positive">+{Math.max(0.1, depth / 50).toFixed(1)}σ</dd></div>
              <div><dt>{copy.context.regime}</dt><dd>{copy.context.regimeValue}</dd></div>
              <div><dt>{copy.context.bias}</dt><dd className={primary?.bias}>{primary?.bias ?? copy.shared.neutral}</dd></div>
              <div><dt>{copy.context.invalidation}</dt><dd>{primary ? (primary.price * .985).toLocaleString("en-US", { maximumFractionDigits: 2 }) : "—"}</dd></div>
            </dl>
          </article>
        </div>
        <label className="context-control">
          <span>{copy.context.sensitivity}</span>
          <input type="range" min="20" max="100" value={depth} onChange={(event) => setDepth(Number(event.target.value))} />
          <output>{depth}%</output>
        </label>
      </div>
    </section>
  );
}
