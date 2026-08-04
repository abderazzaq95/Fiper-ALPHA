"use client";

import { useEffect, useState } from "react";

interface FrameSequenceState {
  images: ReadonlyMap<number, HTMLImageElement>;
  loadedCount: number;
  isCriticalReady: boolean;
}

const CRITICAL_FRAME_COUNT = 10;
const BACKGROUND_BATCH_SIZE = 6;
const EMPTY_IMAGES: ReadonlyMap<number, HTMLImageElement> = new Map();

export function useFrameSequence(
  frames: readonly string[],
  enabled: boolean
): FrameSequenceState {
  const [images, setImages] = useState<ReadonlyMap<number, HTMLImageElement>>(EMPTY_IMAGES);
  const [isCriticalReady, setCriticalReady] = useState(false);

  useEffect(() => {
    if (!enabled || frames.length === 0) return;

    let cancelled = false;
    let timerId = 0;
    const loadedImages = new Map<number, HTMLImageElement>();

    const loadFrame = (index: number): Promise<void> =>
      new Promise((resolve) => {
        const source = frames[index];
        if (!source || cancelled) {
          resolve();
          return;
        }

        const image = new Image();
        image.decoding = "async";
        image.onload = () => {
          if (!cancelled) {
            loadedImages.set(index, image);
            setImages(new Map(loadedImages));
          }
          resolve();
        };
        image.onerror = () => resolve();
        image.src = source;
      });

    const criticalCount = Math.min(CRITICAL_FRAME_COUNT, frames.length);
    const criticalIndices = Array.from({ length: criticalCount }, (_, index) => index);

    void Promise.all(criticalIndices.map(loadFrame)).then(() => {
      if (cancelled) return;
      setCriticalReady(loadedImages.size > 0);

      let cursor = criticalCount;
      const loadNextBatch = () => {
        if (cancelled || cursor >= frames.length) return;
        const end = Math.min(cursor + BACKGROUND_BATCH_SIZE, frames.length);
        const batch = Array.from({ length: end - cursor }, (_, offset) => cursor + offset);
        cursor = end;
        void Promise.all(batch.map(loadFrame)).then(() => {
          if (!cancelled) timerId = window.setTimeout(loadNextBatch, 80);
        });
      };
      timerId = window.setTimeout(loadNextBatch, 160);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      loadedImages.forEach((image) => {
        image.onload = null;
        image.onerror = null;
        image.src = "";
      });
      loadedImages.clear();
    };
  }, [enabled, frames]);

  return {
    images: enabled ? images : EMPTY_IMAGES,
    loadedCount: enabled ? images.size : 0,
    isCriticalReady: enabled && isCriticalReady,
  };
}

