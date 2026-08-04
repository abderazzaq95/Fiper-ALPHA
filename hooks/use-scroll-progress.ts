"use client";

import { useEffect, useState, type RefObject } from "react";

interface ScrollProgress {
  progress: number;
  isActive: boolean;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function useScrollProgress(
  targetRef: RefObject<HTMLElement | null>
): ScrollProgress {
  const [state, setState] = useState<ScrollProgress>({
    progress: 0,
    isActive: true,
  });

  useEffect(() => {
    let frameId = 0;

    const measure = () => {
      frameId = 0;
      const target = targetRef.current;
      if (!target) return;

      const rect = target.getBoundingClientRect();
      const scrollableDistance = Math.max(1, rect.height - window.innerHeight);
      const progress = clamp(-rect.top / scrollableDistance, 0, 1);
      const isActive = rect.bottom > 0 && rect.top < window.innerHeight;

      setState((current) => {
        if (
          Math.abs(current.progress - progress) < 0.0005 &&
          current.isActive === isActive
        ) {
          return current;
        }
        return { progress, isActive };
      });
    };

    const scheduleMeasure = () => {
      if (frameId !== 0) return;
      frameId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
    };
  }, [targetRef]);

  return state;
}

