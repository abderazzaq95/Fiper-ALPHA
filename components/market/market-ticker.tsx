import type { PriceTick } from "@/types/market";

export function MarketTicker({ prices }: { prices: PriceTick[] }) {
  const doubled = [...prices, ...prices];

  return (
    <div className="ticker-band">
      <div className="fade-l" />
      <div className="fade-r" />
      <div className="ticker-track">
        {doubled.map((p, i) => {
          const dir = p.changePct > 0 ? "up" : p.changePct < 0 ? "down" : undefined;
          const arrow = p.changePct > 0 ? "▲" : p.changePct < 0 ? "▼" : "•";
          return (
            <span className="tick" key={`${p.symbol}-${i}`}>
              <b>{p.symbol}</b> {p.price.toLocaleString("en-US")}{" "}
              <span className={dir}>
                {arrow} {Math.abs(p.changePct).toFixed(2)}%
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
