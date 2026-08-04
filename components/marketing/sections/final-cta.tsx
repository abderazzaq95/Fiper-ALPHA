import Link from "next/link";
import type { MarketingDictionary } from "@/lib/marketing/dictionaries";

export function FinalCta({ copy }: { copy: MarketingDictionary }) {
  return (
    <section className="phase-section final-cta-section" id="final-cta" aria-labelledby="final-cta-title">
      <div className="final-cta-field" aria-hidden="true"><i /><i /><i /><span /><span /></div>
      <div className="phase-shell final-cta-content"><p className="phase-eyebrow">{copy.cta.eyebrow}</p><h2 id="final-cta-title">{copy.cta.title}</h2><p>{copy.cta.body}</p><div><Link className="btn btn-primary" href="/dashboard">{copy.cta.primary}</Link><Link className="text-link" href="#cinematic-hero">{copy.cta.secondary} ↑</Link></div></div>
    </section>
  );
}
