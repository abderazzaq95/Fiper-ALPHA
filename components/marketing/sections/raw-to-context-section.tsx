"use client";

import { useState, type CSSProperties } from "react";
import type { MarketingDictionary } from "@/lib/marketing/dictionaries";
import type { CalendarEvent, Candle, PriceTick } from "@/types/market";

type VariableStyle = CSSProperties & Record<`--${string}`, string | number>;

function ContextTrace({ candles }: { candles: Candle[] }) {
  const data = candles.slice(-28);
  if (!data.length) return null;
  const min = Math.min(...data.map((item) => item.low));
  const max = Math.max(...data.map((item) => item.high));
  const range = max - min || 1;
  const points = data.map((item,index)=>`${(index/Math.max(1,data.length-1))*100},${82-((item.close-min)/range)*64}`).join(" ");
  return <svg className="context-trace" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 82 H100" /><polyline points={points} /></svg>;
}

export function RawToContextSection({ copy, event, events, prices, candles }: { copy: MarketingDictionary; event: CalendarEvent; events: CalendarEvent[]; prices: PriceTick[]; candles: Candle[] }) {
  const [depth,setDepth]=useState(62);
  const primary=prices[0];
  const rows=(events.length?events:[event]).slice(0,8);
  const actual=event.forecast || event.prior;
  const style={"--context-depth":`${depth}%`,"--reveal-position":`${depth}%`} as VariableStyle;
  return (
    <section className="phase-section context-section" id="context" aria-labelledby="context-title">
      <div className="phase-shell">
        <header className="phase-heading split-heading"><div><p className="phase-eyebrow">{copy.context.eyebrow}</p><h2 id="context-title">{copy.context.title}</h2></div><p>{copy.context.body}</p></header>
        <div className="context-reveal-labels" aria-hidden="true"><span>BEFORE / {copy.context.before}</span><strong>AFTER / {copy.context.after}</strong></div>
        <div className="context-comparison context-reveal" style={style}>
          <article className="raw-panel context-layer">
            <header><span className="panel-index">RAW / GLOBAL CALENDAR</span><h3>{copy.context.before}</h3></header>
            <div className="raw-calendar-head"><span>TIME</span><span>CCY</span><span>IMPACT</span><span>EVENT</span><span>{copy.context.forecast}</span></div>
            <div className="raw-calendar-body">{rows.map((item,index)=><div key={`${item.time}-${item.event}-${index}`}><time>{item.time}</time><b>{item.country}</b><i className={item.importance} /><strong>{item.event}</strong><span>{item.forecast}</span></div>)}</div>
            <div className="raw-calendar-noise" aria-hidden="true"><i/><i/><i/></div>
          </article>
          <article className="resolved-panel context-layer">
            <div className="resolved-dashboard-ghost" aria-hidden="true" />
            <header><span className="panel-index">FIPER / ACTIONABLE CONTEXT</span><h3>{copy.context.after}</h3></header>
            <div className="resolved-playbook">
              <div className="playbook-event"><span>{event.country} / {event.time}</span><strong>{event.event}</strong><p>{copy.context.summary}</p></div>
              <div className="playbook-thresholds"><div className="active"><span>{copy.context.actual}</span><strong>{actual}</strong><b>VERY {primary?.bias?.toUpperCase()}</b></div><div><span>{copy.context.forecast}</span><strong>{event.forecast}</strong><b>{copy.context.regimeValue}</b></div><div><span>{copy.context.previous}</span><strong>{event.prior}</strong><b>{copy.context.invalidation}</b></div></div>
              <ContextTrace candles={candles} />
              <footer><span>{copy.context.surprise}<b>+{Math.max(.1,depth/50).toFixed(1)}σ</b></span><span>{copy.context.bias}<b className={primary?.bias}>{primary?.bias}</b></span><span>{copy.shared.confidence}<b>{Math.min(96,68+Math.round(depth/3))}%</b></span></footer>
            </div>
          </article>
          <div className="context-reveal-divider" aria-hidden="true"><i /><span>↔</span></div>
        </div>
        <label className="context-control context-reveal-control"><span>{copy.context.sensitivity}</span><input aria-label={copy.context.sensitivity} type="range" min="12" max="88" value={depth} onChange={(change)=>setDepth(Number(change.target.value))}/><output>{depth}%</output></label>
      </div>
    </section>
  );
}
