import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export function ProblemSolution({ dict }: { dict: Dictionary }) {
  return (
    <section id="problem">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">{dict.problem.eyebrow}</div>
          <h2>{dict.problem.title}</h2>
        </div>
        <div className="compare">
          <div className="compare-card before">
            <div className="compare-label">{dict.problem.before_label}</div>
            <ul>
              {dict.problem.before_items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="compare-card after">
            <div className="compare-label">{dict.problem.after_label}</div>
            <ul>
              {dict.problem.after_items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
