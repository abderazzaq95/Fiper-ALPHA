"use client";

import { useEffect } from "react";

const SELECTOR = [
  ".phase-section",
  ".interpretation-stage",
  ".context-comparison",
  ".bias-console",
  ".pipeline-map",
  ".product-frame",
  ".feature-orbit",
  ".comparison-table",
  ".pricing-spectrum",
].join(",");

export function LandingExperience() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));

    if (reduceMotion) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");

          entry.target.querySelectorAll<HTMLElement>(".count-up[data-count]").forEach((node) => {
            const target = Number(node.dataset.count ?? 0);
            const suffix = node.dataset.suffix ?? "";
            const start = performance.now();
            const duration = 920;
            const animate = (now: number) => {
              const progress = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - progress, 3);
              node.textContent = `${Math.round(target * eased)}${suffix}`;
              if (progress < 1) requestAnimationFrame(animate);
            };
            requestAnimationFrame(animate);
          });
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -10%" }
    );

    nodes.forEach((node) => observer.observe(node));

    const onPointerMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--fiper-pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--fiper-pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <div className="fiper-cursor-field" aria-hidden="true" />;
}
