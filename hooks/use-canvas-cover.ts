"use client";

import { useLayoutEffect, useState, type RefObject } from "react";

export interface CanvasSize {
  cssWidth: number;
  cssHeight: number;
  pixelWidth: number;
  pixelHeight: number;
  dpr: number;
}

const EMPTY_SIZE: CanvasSize = {
  cssWidth: 0,
  cssHeight: 0,
  pixelWidth: 0,
  pixelHeight: 0,
  dpr: 1,
};

export function useCanvasCover(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  maxDpr = 1.5
): CanvasSize {
  const [size, setSize] = useState<CanvasSize>(EMPTY_SIZE);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const cssWidth = Math.max(1, Math.round(bounds.width));
      const cssHeight = Math.max(1, Math.round(bounds.height));
      const dpr = Math.min(maxDpr, Math.max(1, window.devicePixelRatio || 1));
      const pixelWidth = Math.round(cssWidth * dpr);
      const pixelHeight = Math.round(cssHeight * dpr);

      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;

      setSize((current) => {
        if (
          current.pixelWidth === pixelWidth &&
          current.pixelHeight === pixelHeight &&
          current.dpr === dpr
        ) {
          return current;
        }

        return { cssWidth, cssHeight, pixelWidth, pixelHeight, dpr };
      });
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => observer.disconnect();
  }, [canvasRef, maxDpr]);

  return size;
}

