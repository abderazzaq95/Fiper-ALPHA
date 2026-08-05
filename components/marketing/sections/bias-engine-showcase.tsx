"use client";

import { useState } from "react";
import type { MarketingDictionary } from "@/lib/marketing/dictionaries";
import type { BiasMarketView } from "@/lib/marketing/types";

export function BiasEngineShowcase({ copy, markets }: { copy: MarketingDictionary; markets: BiasMarketView[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = markets[activeIndex] ?? markets[0];
  if (!active) return null;
  return (
    <section className="phase-section bias-engine-section" id="bias-engine" aria-labelledby="bias-engine-title">
      <div className="phase-shell">
        <header className="phase-heading split-heading">
          <div><p className="phase-eyebrow">{copy.bias.eyebrow}</p><h2 id="bias-engine-title">{copy.bias.title}</h2></div>
          <p>{copy.bias.body}</p>
        </header>
        <div className="bias-console">
          <div className="bias-tabs" role="tablist" aria-label={copy.bias.title}>
            {markets.map((market, index) => <button role="tab" aria-selected={index === activeIndex} tabIndex={index === activeIndex ? 0 : -1} key={market.item.symbol} onClick={() => setActiveIndex(index)}><span>{market.item.symbol}</span><small>{market.price.changePct >= 0 ? "+" : ""}{market.price.changePct.toFixed(2)}%</small></button>)}
          </div>
          <div className="bias-console-grid" role="tabpanel">
            <article className="bias-thesis">
              <div className="bias-gauge" style={{ "--confidence": `${active.confidence * 3.6}deg` } as React.CSSProperties}>
                <div><strong className="count-up" data-count={active.confidence}>{active.confidence}</strong><span>{copy.shared.confidence}</span></div>
              </div>
              <span className="node-label">{copy.bias.thesis}</span>
              <h3>{active.item.label}</h3>
              <div className={`bias-direction ${active.item.dayBias}`}>{active.item.dayBias}</div>
              <p>{active.thesis}</p>
              <dl><div><dt>{copy.shared.intraday}</dt><dd>{active.item.dayBias}</dd></div><div><dt>{copy.shared.swing}</dt><dd>{active.item.swingBias}</dd></div></dl>
            </article>
            <div className="bias-evidence">
              <div><h3>{copy.bias.factorsFor}</h3>{active.positiveFactors.map((factor, index) => <p key={factor}><span>0{index + 1}</span>{factor}</p>)}</div>
              <div><h3>{copy.bias.factorsAgainst}</h3>{active.negativeFactors.map((factor, index) => <p key={factor}><span>0{index + 1}</span>{factor}</p>)}</div>
            </div>
            <article className="scenario-map">
              <h3>{copy.bias.scenarios}</h3>
              {active.scenarios.map((scenario) => <div className={`scenario-row ${scenario.tone}`} key={scenario.label}><div><strong>{scenario.label}</strong><span>{scenario.copy}</span></div><b className="count-up" data-count={scenario.probability} data-suffix="%">{scenario.probability}%</b><i style={{ "--probability": `${scenario.probability}%` } as React.CSSProperties} /></div>)}
              <footer><span>{copy.bias.invalidation}</span><strong>{active.invalidation}</strong></footer>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
