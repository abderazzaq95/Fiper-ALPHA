"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { CinematicLoader } from "./cinematic-loader";
import { FrameSequenceCanvas } from "./frame-sequence-canvas";
import { MarketIntelligenceCore } from "./market-intelligence-core";
import { ReducedMotionFallback } from "./reduced-motion-fallback";
import type { HeroMarketDatum, HeroNewsDatum, HeroRendererMode } from "./types";

interface HeroRendererProps {
  mode: HeroRendererMode;
  frames?: readonly string[];
  locale: Locale;
  direction: "ltr" | "rtl";
  heroCopy: Dictionary["hero"];
  copy: Dictionary["cinematic"];
  markets: HeroMarketDatum[];
  news: HeroNewsDatum[];
}

interface PhaseDefinition {
  label: string;
  title: string;
  body: string;
}

type VariableStyle = CSSProperties & Record<`--${string}`, string | number>;

function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

function phaseOpacity(progress: number, index: number): number {
  const center = index / 3;
  const distance = Math.abs(progress - center);
  return clamp(1 - distance * 4.4);
}

function formatMarketPrice(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "ar" ? "ar-IQ" : "en-US", {
    maximumFractionDigits: 2,
  }).format(value);
}

function localizedBias(
  bias: HeroMarketDatum["bias"],
  copy: Dictionary["cinematic"]
): string {
  if (bias === "bullish") return copy.bias_bullish;
  if (bias === "bearish") return copy.bias_bearish;
  return copy.bias_neutral;
}

export function HeroRenderer({
  mode,
  frames = [],
  locale,
  direction,
  heroCopy,
  copy,
  markets,
  news,
}: HeroRendererProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { progress, isActive } = useScrollProgress(sectionRef);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const rtl = direction === "rtl";

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const phases = useMemo<PhaseDefinition[]>(
    () => [
      { label: copy.phase_1_label, title: copy.phase_1_title, body: copy.phase_1_body },
      { label: copy.phase_2_label, title: copy.phase_2_title, body: copy.phase_2_body },
      { label: copy.phase_3_label, title: copy.phase_3_title, body: copy.phase_3_body },
      { label: copy.phase_4_label, title: copy.phase_4_title, body: copy.phase_4_body },
    ],
    [copy]
  );

  const activePhase = Math.min(3, Math.floor(progress * 4));
  const event = news[0];
  const effectiveMode: HeroRendererMode =
    prefersReducedMotion || isMobile || mode === "reduced-motion"
      ? "reduced-motion"
      : mode === "frame-sequence" && frames.length > 0
        ? "frame-sequence"
        : "procedural";

  const markReady = useCallback(() => setIsReady(true), []);
  const heroStyle: VariableStyle = {
    "--cinematic-progress": progress.toFixed(4),
    "--interpretation": clamp((progress - 0.18) / 0.3).toFixed(4),
    "--impact": clamp((progress - 0.42) / 0.3).toFixed(4),
    "--resolved": clamp((progress - 0.68) / 0.28).toFixed(4),
  };

  return (
    <section
      ref={sectionRef}
      id="cinematic-hero"
      className={`cinematic-hero mode-${effectiveMode} phase-${activePhase + 1}`} data-phase={activePhase + 1}
      style={heroStyle}
      aria-labelledby="cinematic-title"
    >
      <div className="cinematic-sticky">
        <div className="cinematic-renderer" data-renderer={effectiveMode}>
          {effectiveMode === "procedural" && (
            <MarketIntelligenceCore
              markets={markets}
              progress={progress}
              isActive={isActive}
              rtl={rtl}
              onReady={markReady}
            />
          )}
          {effectiveMode === "frame-sequence" && (
            <FrameSequenceCanvas
              frames={frames}
              progress={progress}
              isActive={isActive}
              onReady={markReady}
            />
          )}
          {effectiveMode === "reduced-motion" && (
            <ReducedMotionFallback onReady={markReady} />
          )}
          <div className="cinematic-vignette" aria-hidden="true" />
          <div className="cinematic-scan" aria-hidden="true" />
          <div className="fiper-signature" aria-hidden="true">
            <span className="fiper-signature-axis axis-x" />
            <span className="fiper-signature-axis axis-y" />
            <span className="fiper-signature-ring ring-a" />
            <span className="fiper-signature-ring ring-b" />
            <span className="fiper-signature-ring ring-c" />
            <span className="fiper-signature-mark"><i /><i /><i /><b>&alpha;</b></span>
            <small>FIPER / ALPHA</small>
          </div>
        </div>

        <CinematicLoader visible={!isReady} label={copy.loader} />

        <div className="cinematic-hud" aria-label={copy.system_status_label}>
          <span className="system-status-dot" aria-hidden="true" />
          <span>{copy.system_status}</span>
          <span className="hud-separator" aria-hidden="true" />
          <span>{copy.demo_data}</span>
        </div>

        <div className="cinematic-copy">
          <p className="cinematic-overline">{heroCopy.eyebrow}</p>
          <h1 id="cinematic-title">
            {heroCopy.title_1}
            <span>{heroCopy.title_2}</span>
          </h1>
          <p className="cinematic-subtitle">{heroCopy.subtitle}</p>
          <div className="cinematic-actions">
            <Link className="btn cinematic-primary" href="#problem">
              {heroCopy.cta_primary}
              <span aria-hidden="true">↗</span>
            </Link>
            <Link className="btn cinematic-secondary" href="/dashboard">
              {heroCopy.cta_secondary}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="phase-narrative" aria-hidden="true">
          {phases.map((phase, index) => (
            <article
              className={`phase-caption${activePhase === index ? " active" : ""}`}
              key={phase.label}
              style={{ opacity: phaseOpacity(progress, index) }}
            >
              <span>{phase.label}</span>
              <h2>{phase.title}</h2>
              <p>{phase.body}</p>
            </article>
          ))}
        </div>

        <ol className="sr-only">
          {phases.map((phase) => (
            <li key={phase.label}>
              <h2>{phase.title}</h2>
              <p>{phase.body}</p>
            </li>
          ))}
        </ol>

        <div className="phase-rail" aria-label={copy.progress_label}>
          {phases.map((phase, index) => (
            <div className={activePhase === index ? "active" : undefined} key={phase.label}>
              <span className="phase-number">0{index + 1}</span>
              <span className="phase-name">{phase.label}</span>
            </div>
          ))}
        </div>

        <div className="noise-field" aria-hidden={activePhase !== 0}>
          {news.slice(0, 3).map((item, index) => (
            <div className={`noise-headline noise-headline-${index + 1}`} key={item.headline}>
              <span>{item.source}</span>
              <b>{item.headline}</b>
            </div>
          ))}
          {copy.data_fragments.map((fragment, index) => (
            <span className={`data-fragment data-fragment-${index + 1}`} key={fragment}>
              {fragment}
            </span>
          ))}
        </div>

        {event && (
          <aside className="intelligence-panel" aria-label={copy.interpretation_panel_label}>
            <header>
              <span>{copy.event_analysis}</span>
              <span className="panel-live">{copy.processing}</span>
            </header>
            <p className="intelligence-headline">{event.headline}</p>
            <p className="intelligence-reasoning">{event.explanation}</p>
            <div className="intelligence-metrics">
              <div>
                <span>{copy.importance}</span>
                <strong>{event.impact === "high" ? copy.importance_high : copy.importance_medium}</strong>
              </div>
              <div>
                <span>{copy.sentiment}</span>
                <strong className="positive">
                  {event.sentiment === "positive" ? copy.sentiment_positive : copy.sentiment_neutral}
                </strong>
              </div>
              <div>
                <span>{copy.time_horizon}</span>
                <strong>{copy.horizon_value}</strong>
              </div>
              <div
                className="confidence-meter"
                style={{ "--confidence": `${event.confidence}%` } as VariableStyle}
              >
                <span>{copy.confidence}</span>
                <strong>{event.confidence}%</strong>
              </div>
            </div>
          </aside>
        )}

        <div className="asset-map" aria-label={copy.affected_assets}>
          <svg viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
            {markets.slice(0, 4).map((market, index) => {
              const targets = rtl
                ? [
                    [225, 140],
                    [150, 305],
                    [195, 505],
                    [355, 612],
                  ]
                : [
                    [775, 140],
                    [850, 305],
                    [805, 505],
                    [645, 612],
                  ];
              const target = targets[index] ?? [800, 350];
              return (
                <path
                  key={market.symbol}
                  d={`M500 350 Q${rtl ? 390 : 610} ${170 + index * 105} ${target[0]} ${target[1]}`}
                />
              );
            })}
          </svg>
          {markets.slice(0, 4).map((market, index) => (
            <div
              className={`asset-node asset-node-${index + 1} ${market.bias}`}
              key={market.symbol}
            >
              <span>
                <bdi>{market.symbol}</bdi> · {localizedBias(market.bias, copy)}
              </span>
              <strong>{formatMarketPrice(market.price, locale)}</strong>
              <small>
                {market.changePct >= 0 ? "+" : ""}
                {market.changePct.toFixed(2)}%
              </small>
            </div>
          ))}
        </div>

        <div className="mobile-phase-strip" aria-label={copy.progress_label}>
          {phases.map((phase, index) => (
            <span key={phase.label}>
              <b>0{index + 1}</b> {phase.label}
            </span>
          ))}
        </div>

        <div className="cinematic-scroll-cue" aria-hidden="true">
          <span>{copy.scroll_cue}</span>
          <div>
            <i style={{ transform: `scaleX(${Math.max(0.025, progress)})` }} />
          </div>
        </div>

        <div className="cinematic-ticker" aria-label={copy.market_ticker_label}>
          <div className="cinematic-ticker-track">
            {[...markets, ...markets].map((market, index) => (
              <span key={`${market.symbol}-${index}`} aria-hidden={index >= markets.length}>
                <bdi>{market.symbol}</bdi>
                <strong>{formatMarketPrice(market.price, locale)}</strong>
                <em className={market.changePct >= 0 ? "up" : "down"}>
                  {market.changePct >= 0 ? "▲" : "▼"} {Math.abs(market.changePct).toFixed(2)}%
                </em>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

