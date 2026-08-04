import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export function Faq({ dict }: { dict: Dictionary }) {
  const items = [
    { q: dict.faq.q1, a: dict.faq.a1 },
    { q: dict.faq.q2, a: dict.faq.a2 },
    { q: dict.faq.q3, a: dict.faq.a3 },
    { q: dict.faq.q4, a: dict.faq.a4 },
  ];

  return (
    <section id="faq">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">{dict.faq.eyebrow}</div>
          <h2>{dict.faq.title}</h2>
        </div>
        <div>
          {items.map((item) => (
            <div className="faq-item" key={item.q}>
              <div className="faq-q">{item.q}</div>
              <div className="faq-a">{item.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
