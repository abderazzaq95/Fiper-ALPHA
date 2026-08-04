import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export function Pricing({ dict }: { dict: Dictionary }) {
  return (
    <section id="pricing">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">{dict.pricing.eyebrow}</div>
          <h2>{dict.pricing.title}</h2>
        </div>
        <div className="price-card">
          <div className="price-name">{dict.pricing.plan_name.toUpperCase()}</div>
          <div className="price-value">{dict.pricing.plan_price}</div>
          <div className="price-note">{dict.pricing.plan_note}</div>
          <ul>
            {dict.pricing.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <a className="btn btn-primary" href="#">
            {dict.pricing.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
