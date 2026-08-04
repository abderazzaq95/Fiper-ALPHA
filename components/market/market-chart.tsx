"use client";

import {
  CandlestickSeries,
  ColorType,
  createChart,
  type IChartApi,
  type ISeriesApi,
  type UTCTimestamp,
} from "lightweight-charts";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Asset, Candle } from "@/types/market";

export function MarketChart({
  assets,
  candlesBySymbol,
  selectLabel,
}: {
  assets: Asset[];
  candlesBySymbol: Record<string, Candle[]>;
  selectLabel: string;
}) {
  const [symbol, setSymbol] = useState(assets[0]?.symbol ?? "");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const chartRef = useRef<IChartApi | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const chart = createChart(container, {
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: "#9aa3b2",
      },
      grid: {
        vertLines: { color: "#22283355" },
        horzLines: { color: "#22283355" },
      },
      width: container.clientWidth,
      height: 340,
      timeScale: { borderColor: "#2c3442" },
      rightPriceScale: { borderColor: "#2c3442" },
    });

    const series = chart.addSeries(CandlestickSeries, {
      upColor: "#3ddc84",
      downColor: "#ff5c5c",
      borderVisible: false,
      wickUpColor: "#3ddc84",
      wickDownColor: "#ff5c5c",
    });

    chartRef.current = chart;
    seriesRef.current = series;

    const handleResize = () => {
      chart.applyOptions({ width: container.clientWidth });
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
    };
  }, []);

  const candles = useMemo(() => candlesBySymbol[symbol] ?? [], [candlesBySymbol, symbol]);

  useEffect(() => {
    const series = seriesRef.current;
    if (!series) return;
    series.setData(
      candles.map((c) => ({
        time: c.time as UTCTimestamp,
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
      }))
    );
    chartRef.current?.timeScale().fitContent();
  }, [candles]);

  return (
    <div className="market-chart">
      <div className="market-chart-toolbar">
        <label>
          <span className="market-chart-select-label">{selectLabel}</span>
          <select value={symbol} onChange={(e) => setSymbol(e.target.value)}>
            {assets.map((a) => (
              <option key={a.symbol} value={a.symbol}>
                {a.symbol} — {a.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div ref={containerRef} className="market-chart-canvas" />
    </div>
  );
}
