import type { MarketingDictionary } from "@/lib/marketing/dictionaries";

export function SystemPipelineSection({ copy }: { copy: MarketingDictionary }) {
  return (
    <section className="phase-section pipeline-section" id="how" aria-labelledby="pipeline-title">
      <div className="phase-shell">
        <header className="phase-heading phase-heading-centered"><p className="phase-eyebrow">{copy.pipeline.eyebrow}</p><h2 id="pipeline-title">{copy.pipeline.title}</h2><p>{copy.pipeline.body}</p></header>
        <div className="pipeline-map">
          <div className="pipeline-inputs">{copy.pipeline.inputs.map((input, index) => <div key={input}><span>IN / 0{index + 1}</span><strong>{input}</strong><i /></div>)}</div>
          <div className="pipeline-core" aria-label="Fiper Alpha intelligence core"><div className="pipeline-core-rings" aria-hidden="true"><i /><i /><i /></div><span>FIPER</span><strong>&alpha;</strong><small>INTELLIGENCE CORE</small></div>
          <div className="pipeline-stages">{copy.pipeline.stages.map((stage, index) => <div key={stage}><span>{String(index + 1).padStart(2, "0")}</span><strong>{stage}</strong></div>)}</div>
          <div className="pipeline-outputs">{copy.pipeline.outputs.map((output, index) => <div key={output}><i /><strong>{output}</strong><span>OUT / 0{index + 1}</span></div>)}</div>
        </div>
      </div>
    </section>
  );
}
