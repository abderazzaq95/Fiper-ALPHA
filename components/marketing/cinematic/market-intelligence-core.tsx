"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useCanvasCover } from "@/hooks/use-canvas-cover";
import type { HeroMarketDatum } from "./types";

interface MarketIntelligenceCoreProps {
  markets: HeroMarketDatum[];
  progress: number;
  isActive: boolean;
  rtl: boolean;
  onReady: () => void;
}

type PacketKind = "news" | "macro" | "price" | "sentiment";

interface DataPacket {
  kind: PacketKind;
  seed: number;
  lane: number;
}

const GOLD = "#d6aa55";
const GOLD_PALE = "#f0d79b";
const GREEN = "#58b889";
const RED = "#c96868";
const BLUE = "#778da8";
const PACKET_KINDS: PacketKind[] = ["news", "macro", "price", "sentiment"];

const PACKETS: DataPacket[] = Array.from({ length: 56 }, (_, index) => ({
  kind: PACKET_KINDS[index % PACKET_KINDS.length] ?? "price",
  seed: ((index * 47) % 101) / 101,
  lane: index % 7,
}));

function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(start: number, end: number, value: number): number {
  const normalized = clamp((value - start) / Math.max(0.0001, end - start));
  return normalized * normalized * (3 - 2 * normalized);
}

function lerp(start: number, end: number, amount: number): number {
  return start + (end - start) * amount;
}

function packetColor(kind: PacketKind): string {
  if (kind === "macro") return GOLD;
  if (kind === "sentiment") return GREEN;
  if (kind === "news") return BLUE;
  return "#aeb9c7";
}

function biasColor(bias: HeroMarketDatum["bias"]): string {
  if (bias === "bullish") return GREEN;
  if (bias === "bearish") return RED;
  return BLUE;
}

function drawCoverClear(
  context: CanvasRenderingContext2D,
  width: number,
  height: number
): void {
  context.clearRect(0, 0, width, height);
  const wash = context.createRadialGradient(
    width * 0.58,
    height * 0.48,
    0,
    width * 0.58,
    height * 0.48,
    Math.max(width, height) * 0.72
  );
  wash.addColorStop(0, "rgba(28, 38, 50, 0.22)");
  wash.addColorStop(0.42, "rgba(10, 14, 20, 0.08)");
  wash.addColorStop(1, "rgba(3, 5, 8, 0)");
  context.fillStyle = wash;
  context.fillRect(0, 0, width, height);
}

function drawDataGrid(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  resolved: number
): void {
  const spacing = Math.max(46, Math.min(width, height) * 0.075);
  context.save();
  context.globalAlpha = 0.12 + resolved * 0.08;
  context.strokeStyle = "#5e6c7e";
  context.lineWidth = 0.6;
  context.setLineDash([1, 9]);

  for (let x = -(height * 0.25); x < width + height * 0.25; x += spacing) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x - height * 0.18, height);
    context.stroke();
  }

  for (let y = spacing; y < height; y += spacing) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }
  context.restore();
}

function drawCandleTrace(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
  marketDrift: number
): void {
  const reveal = smoothstep(0.02, 0.3, progress) * (1 - smoothstep(0.72, 0.98, progress) * 0.55);
  if (reveal <= 0.01) return;

  const count = Math.max(18, Math.floor(width / 68));
  const startX = width * 0.04;
  const span = width * 0.92;
  const baseline = height * 0.78;
  const drift = marketDrift * height * 0.006;

  context.save();
  context.globalAlpha = reveal * 0.62;
  context.lineWidth = 1;

  for (let index = 0; index < count; index += 1) {
    const ratio = index / Math.max(1, count - 1);
    const x = startX + ratio * span;
    const wave = Math.sin(index * 1.37) * 12 + Math.cos(index * 0.52) * 9;
    const centerY = baseline - wave - drift * ratio;
    const bodyHeight = 5 + ((index * 13) % 17);
    const up = Math.sin(index * 0.91 + marketDrift) > -0.08;

    context.strokeStyle = up ? GREEN : RED;
    context.fillStyle = up ? "rgba(88, 184, 137, .3)" : "rgba(201, 104, 104, .3)";
    context.beginPath();
    context.moveTo(x, centerY - bodyHeight * 1.05);
    context.lineTo(x, centerY + bodyHeight * 1.2);
    context.stroke();
    context.fillRect(x - 2.5, centerY - bodyHeight * 0.45, 5, bodyHeight * 0.9);
  }

  context.restore();
}

function drawCore(
  context: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  radius: number,
  time: number,
  interpretation: number,
  resolved: number
): void {
  const pulse = Math.sin(time * 0.0012) * 0.025 + 1;
  const coreRadius = radius * pulse;

  context.save();
  const halo = context.createRadialGradient(
    centerX,
    centerY,
    coreRadius * 0.25,
    centerX,
    centerY,
    coreRadius * 2.35
  );
  halo.addColorStop(0, `rgba(240, 215, 155, ${0.22 + interpretation * 0.2})`);
  halo.addColorStop(0.35, `rgba(214, 170, 85, ${0.1 + resolved * 0.08})`);
  halo.addColorStop(1, "rgba(214, 170, 85, 0)");
  context.fillStyle = halo;
  context.beginPath();
  context.arc(centerX, centerY, coreRadius * 2.35, 0, Math.PI * 2);
  context.fill();

  const shell = context.createRadialGradient(
    centerX - coreRadius * 0.33,
    centerY - coreRadius * 0.42,
    coreRadius * 0.04,
    centerX,
    centerY,
    coreRadius
  );
  shell.addColorStop(0, "rgba(255, 246, 215, .84)");
  shell.addColorStop(0.16, "rgba(185, 203, 215, .28)");
  shell.addColorStop(0.48, "rgba(62, 76, 91, .16)");
  shell.addColorStop(0.76, "rgba(214, 170, 85, .16)");
  shell.addColorStop(1, "rgba(6, 9, 13, .82)");
  context.fillStyle = shell;
  context.beginPath();
  context.arc(centerX, centerY, coreRadius, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = `rgba(240, 215, 155, ${0.38 + interpretation * 0.35})`;
  context.lineWidth = 1;
  context.beginPath();
  context.arc(centerX, centerY, coreRadius, 0, Math.PI * 2);
  context.stroke();

  context.globalAlpha = 0.34 + interpretation * 0.34;
  for (let ring = 0; ring < 5; ring += 1) {
    const ringRadius = coreRadius * (0.28 + ring * 0.145);
    context.strokeStyle = ring % 2 === 0 ? GOLD_PALE : BLUE;
    context.lineWidth = ring === 4 ? 0.8 : 0.45;
    context.beginPath();
    context.ellipse(
      centerX,
      centerY,
      ringRadius,
      ringRadius * (0.44 + ring * 0.04),
      time * 0.00012 * (ring % 2 === 0 ? 1 : -1) + ring * 0.62,
      0,
      Math.PI * 2
    );
    context.stroke();
  }

  context.globalAlpha = 0.72 + resolved * 0.2;
  context.fillStyle = GOLD_PALE;
  context.font = `600 ${Math.round(coreRadius * 0.34)}px ui-monospace, monospace`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("α", centerX, centerY + coreRadius * 0.02);
  context.restore();
}

function drawOrbits(
  context: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  radius: number,
  time: number,
  interpretation: number,
  resolved: number
): void {
  context.save();
  context.translate(centerX, centerY);

  for (let ring = 0; ring < 4; ring += 1) {
    const ringRadius = radius * (1.36 + ring * 0.34);
    const rotation = time * 0.00008 * (ring % 2 === 0 ? 1 : -1) + ring * 0.86;
    context.save();
    context.rotate(rotation);
    context.scale(1, 0.42 + ring * 0.045);
    context.strokeStyle = ring === 1 ? GOLD : "#6c7a8b";
    context.globalAlpha = 0.16 + interpretation * 0.2 - resolved * 0.04;
    context.lineWidth = ring === 1 ? 1.1 : 0.7;
    context.setLineDash(ring % 2 === 0 ? [3, 9] : [18, 13]);
    context.beginPath();
    context.arc(0, 0, ringRadius, 0, Math.PI * 2);
    context.stroke();
    context.restore();
  }
  context.restore();
}

function drawPackets(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  centerX: number,
  centerY: number,
  radius: number,
  time: number,
  progress: number
): void {
  const organize = smoothstep(0.14, 0.5, progress);
  const resolve = smoothstep(0.67, 0.94, progress);

  context.save();
  PACKETS.forEach((packet, index) => {
    const angle = packet.seed * Math.PI * 2 + time * 0.00008 * (index % 2 === 0 ? 1 : -1);
    const chaosX = ((packet.seed * 1.713 + packet.lane * 0.137) % 1) * width;
    const chaosY = ((packet.seed * 2.417 + packet.lane * 0.193) % 1) * height;
    const orbitRadius = radius * (1.35 + (packet.lane % 4) * 0.34);
    const orbitX = centerX + Math.cos(angle) * orbitRadius;
    const orbitY = centerY + Math.sin(angle) * orbitRadius * 0.45;
    const resolvedRadius = radius * (1.16 + (packet.lane % 3) * 0.13);
    const resolvedX = centerX + Math.cos(angle * 0.68) * resolvedRadius;
    const resolvedY = centerY + Math.sin(angle * 0.68) * resolvedRadius;
    const organizedX = lerp(chaosX, orbitX, organize);
    const organizedY = lerp(chaosY, orbitY, organize);
    const x = lerp(organizedX, resolvedX, resolve);
    const y = lerp(organizedY, resolvedY, resolve);
    const alpha = 0.16 + (index % 5) * 0.07 + organize * 0.18;

    context.globalAlpha = Math.min(0.72, alpha);
    context.fillStyle = packetColor(packet.kind);
    context.beginPath();
    context.arc(x, y, packet.kind === "macro" ? 2.2 : 1.4, 0, Math.PI * 2);
    context.fill();

    if (index % 9 === 0 && organize < 0.7) {
      context.strokeStyle = packetColor(packet.kind);
      context.lineWidth = 0.5;
      context.strokeRect(x - 5, y - 4, 10, 8);
    }
  });
  context.restore();
}

function drawAssetConnections(
  context: CanvasRenderingContext2D,
  markets: HeroMarketDatum[],
  centerX: number,
  centerY: number,
  radius: number,
  impact: number,
  resolved: number
): void {
  if (impact <= 0.01 || markets.length === 0) return;

  const arcStart = -Math.PI * 0.78;
  const arcEnd = Math.PI * 0.78;
  context.save();

  markets.forEach((market, index) => {
    const ratio = markets.length === 1 ? 0.5 : index / (markets.length - 1);
    const angle = lerp(arcStart, arcEnd, ratio);
    const outerRadius = radius * (2.08 + (index % 2) * 0.17);
    const targetX = centerX + Math.cos(angle) * outerRadius;
    const targetY = centerY + Math.sin(angle) * outerRadius * 0.72;
    const lineProgress = clamp(impact * 1.18);
    const endX = lerp(centerX, targetX, lineProgress);
    const endY = lerp(centerY, targetY, lineProgress);
    const color = biasColor(market.bias);

    context.globalAlpha = 0.22 + impact * 0.45;
    context.strokeStyle = color;
    context.lineWidth = 0.8 + resolved * 0.8;
    context.setLineDash([2, 7]);
    context.beginPath();
    context.moveTo(centerX, centerY);
    context.quadraticCurveTo(
      centerX + Math.cos(angle) * radius * 1.2,
      centerY + Math.sin(angle) * radius * 0.22,
      endX,
      endY
    );
    context.stroke();

    if (lineProgress > 0.86) {
      context.globalAlpha = 0.78;
      context.fillStyle = color;
      context.beginPath();
      context.arc(targetX, targetY, 3 + resolved * 2, 0, Math.PI * 2);
      context.fill();
    }
  });
  context.restore();
}

export function MarketIntelligenceCore({
  markets,
  progress,
  isActive,
  rtl,
  onReady,
}: MarketIntelligenceCoreProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(progress);
  const readyRef = useRef(false);
  const size = useCanvasCover(canvasRef);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || size.pixelWidth === 0 || size.pixelHeight === 0) return;

    let frameId = 0;
    const marketDrift = markets.reduce((sum, market) => sum + market.changePct, 0);

    const draw = (time: number) => {
      const currentProgress = progressRef.current;
      const interpretation = smoothstep(0.18, 0.48, currentProgress);
      const impact = smoothstep(0.42, 0.72, currentProgress);
      const resolved = smoothstep(0.68, 0.96, currentProgress);
      const width = size.cssWidth;
      const height = size.cssHeight;
      const centerX = width < 820 ? width * 0.5 : width * (rtl ? 0.38 : 0.62);
      const centerY = width < 820 ? height * 0.46 : height * 0.51;
      const radius = Math.min(width, height) * (width < 820 ? 0.13 : 0.115);

      context.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
      drawCoverClear(context, width, height);
      drawDataGrid(context, width, height, resolved);
      drawCandleTrace(context, width, height, currentProgress, marketDrift);
      drawPackets(context, width, height, centerX, centerY, radius, time, currentProgress);
      drawAssetConnections(context, markets, centerX, centerY, radius, impact, resolved);
      drawOrbits(context, centerX, centerY, radius, time, interpretation, resolved);
      drawCore(context, centerX, centerY, radius, time, interpretation, resolved);

      if (!readyRef.current) {
        readyRef.current = true;
        onReady();
      }

      if (isActive) frameId = window.requestAnimationFrame(draw);
    };

    frameId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(frameId);
  }, [isActive, markets, onReady, rtl, size]);

  return (
    <canvas
      ref={canvasRef as RefObject<HTMLCanvasElement>}
      className="market-core-canvas"
      aria-hidden="true"
    />
  );
}

