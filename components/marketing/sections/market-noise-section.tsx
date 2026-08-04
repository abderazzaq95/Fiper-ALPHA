"use client";

import { useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import type { MarketingDictionary } from "@/lib/marketing/dictionaries";
import type { NoiseSignal } from "@/lib/marketing/types";

export function MarketNoiseSection({ copy, signals }: { copy: MarketingDictionary; signals: NoiseSignal[] }) {
  const rootRef = useRef<HTMLElement>(null);
  const { progress } = useScrollProgress(rootRef);
  const reduceMotion = usePrefersReducedMotion();
  const resolvedProgress = reduceMotion ? 1 : progress;

  return (
    <section
      className="phase-section noise-section"
      id="problem"
      ref={rootRef}
      style={{ "--noise-progress": resolvedProgress } as React.CSSProperties}
      aria-labelledby="noise-title"
    >
      <div className="noise-sticky">
        <div className="phase-shell noise-layout">
          <header className="phase-heading noise-heading">
            <p className="phase-eyebrow">{copy.noise.eyebrow}</p>
            <h2 id="noise-title">{copy.noise.title}</h2>
            <p>{copy.noise.body}</p>
          </header>
          <div className="noise-field" aria-label={copy.noise.signal}>
            <div className="noise-axis" aria-hidden="true"><span /><span /><span /></div>
            {signals.map((signal, index) => (
              <article
                className={`noise-signal noise-signal-${signal.kind}`}
                key={signal.id}
                style={{
                  "--signal-index": index,
                  "--signal-intensity": `${signal.intensity}%`,
                  "--signal-x": `${12 + ((index * 29) % 76)}%`,
                  "--signal-y": `${9 + ((index * 17) % 72)}%`,
                } as React.CSSProperties}
              >
                <span>{signal.kind}</span>
                <strong>{signal.label}</strong>
                <small>{signal.meta}</small>
              </article>
            ))}
            <div className="noise-resolver" aria-hidden="true">
              <span className="noise-resolver-ring" />
              <span>FIPER / SIGNAL</span>
              <b>{Math.round(resolvedProgress * 100).toString().padStart(2, "0")}</b>
            </div>
          </div>
          <div className="noise-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${resolvedProgress})` }} />
            <p>{copy.noise.prompt}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
