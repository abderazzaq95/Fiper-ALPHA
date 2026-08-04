"use client";

import { useEffect, useRef } from "react";
import { useCanvasCover } from "@/hooks/use-canvas-cover";
import { useFrameSequence } from "@/hooks/use-frame-sequence";

interface FrameSequenceCanvasProps {
  frames: readonly string[];
  progress: number;
  isActive: boolean;
  onReady: () => void;
}

function drawImageCover(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number
): void {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  const x = (width - drawWidth) / 2;
  const y = (height - drawHeight) / 2;
  context.clearRect(0, 0, width, height);
  context.drawImage(image, x, y, drawWidth, drawHeight);
}

function nearestLoadedFrame(
  images: ReadonlyMap<number, HTMLImageElement>,
  requestedIndex: number,
  frameCount: number
): HTMLImageElement | undefined {
  const exact = images.get(requestedIndex);
  if (exact) return exact;

  for (let distance = 1; distance < frameCount; distance += 1) {
    const before = images.get(requestedIndex - distance);
    if (before) return before;
    const after = images.get(requestedIndex + distance);
    if (after) return after;
  }
  return undefined;
}

export function FrameSequenceCanvas({
  frames,
  progress,
  isActive,
  onReady,
}: FrameSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lastFrameRef = useRef(-1);
  const size = useCanvasCover(canvasRef);
  const { images, loadedCount, isCriticalReady } = useFrameSequence(frames, isActive);

  useEffect(() => {
    if (!isCriticalReady || frames.length === 0) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || size.cssWidth === 0 || size.cssHeight === 0) return;

    const frameIndex = Math.min(
      frames.length - 1,
      Math.max(0, Math.round(progress * (frames.length - 1)))
    );
    if (lastFrameRef.current === frameIndex && loadedCount > 0) return;

    const image = nearestLoadedFrame(images, frameIndex, frames.length);
    if (!image) return;

    context.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
    drawImageCover(context, image, size.cssWidth, size.cssHeight);
    lastFrameRef.current = frameIndex;
    onReady();
  }, [frames.length, images, isCriticalReady, loadedCount, onReady, progress, size]);

  return <canvas ref={canvasRef} className="market-core-canvas" aria-hidden="true" />;
}

