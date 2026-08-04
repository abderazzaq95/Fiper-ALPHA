import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export function ProofStats({ dict }: { dict: Dictionary }) {
  const stats = [
    { value: dict.proof.stat1_value, label: dict.proof.stat1_label },
    { value: dict.proof.stat2_value, label: dict.proof.stat2_label },
    { value: dict.proof.stat3_value, label: dict.proof.stat3_label },
  ];

  return (
    <section id="proof">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">{dict.proof.eyebrow}</div>
          <h2>{dict.proof.title}</h2>
        </div>
        <div className="stats">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <div className="value">{stat.value}</div>
              <div className="label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
