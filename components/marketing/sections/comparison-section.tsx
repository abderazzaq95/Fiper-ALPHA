import type { MarketingDictionary } from "@/lib/marketing/dictionaries";

export function ComparisonSection({ copy }: { copy: MarketingDictionary }) {
  return (
    <section className="phase-section comparison-section" aria-labelledby="comparison-title">
      <div className="phase-shell">
        <header className="phase-heading phase-heading-centered"><p className="phase-eyebrow">{copy.compare.eyebrow}</p><h2 id="comparison-title">{copy.compare.title}</h2><p>{copy.compare.body}</p></header>
        <div className="comparison-table" role="table" aria-label={copy.compare.title}>
          <div className="comparison-head" role="row"><span role="columnheader">{copy.compare.traditional}</span><i aria-hidden="true">VS</i><strong role="columnheader">{copy.compare.fiper}</strong></div>
          {copy.compare.rows.map(([traditional, fiper], index) => <div className="comparison-row" role="row" key={traditional}><span role="cell"><b aria-hidden="true">×</b>{traditional}</span><i>{String(index + 1).padStart(2, "0")}</i><strong role="cell"><b aria-hidden="true">+</b>{fiper}</strong></div>)}
        </div>
      </div>
    </section>
  );
}
