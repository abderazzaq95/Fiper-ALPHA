import type { MarketingDictionary } from "@/lib/marketing/dictionaries";

export function FeatureUniverse({ copy }: { copy: MarketingDictionary }) {
  return (
    <section className="phase-section feature-universe-section" id="features" aria-labelledby="feature-universe-title">
      <div className="phase-shell feature-universe-layout">
        <header className="phase-heading"><p className="phase-eyebrow">{copy.features.eyebrow}</p><h2 id="feature-universe-title">{copy.features.title}</h2><p>{copy.features.body}</p></header>
        <div className="feature-orbit">
          <div className="feature-center" aria-hidden="true"><span>F</span><i /><i /></div>
          {copy.features.items.map(([title, body], index) => <article key={title} style={{ "--feature-index": index } as React.CSSProperties}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </div>
    </section>
  );
}
