import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export function HowItWorks({ dict }: { dict: Dictionary }) {
  const steps = [
    { title: dict.how.step1_title, body: dict.how.step1_body },
    { title: dict.how.step2_title, body: dict.how.step2_body },
    { title: dict.how.step3_title, body: dict.how.step3_body },
  ];

  return (
    <section id="how">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">{dict.how.eyebrow}</div>
          <h2>{dict.how.title}</h2>
        </div>
        <div className="steps">
          {steps.map((step) => (
            <div className="step" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
