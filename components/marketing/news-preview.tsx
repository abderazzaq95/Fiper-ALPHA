import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import type { NewsItem } from "@/types/market";

export function NewsPreview({ dict, news }: { dict: Dictionary; news: NewsItem[] }) {
  return (
    <section id="news">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">{dict.news.eyebrow}</div>
          <h2>{dict.news.title}</h2>
          <p style={{ color: "var(--ink-dim)", marginTop: 14 }}>{dict.news.subtitle}</p>
        </div>
        <div className="news-grid">
          {news.map((item) => (
            <div className="news-card" key={`${item.asset}-${item.headline}`}>
              <div>
                <div className="news-asset">{item.asset}</div>
                <div className="news-source">{item.source}</div>
              </div>
              <div>
                <div className="news-headline">{item.headline}</div>
                <div style={{ color: "var(--ink-faint)", fontSize: ".82rem", marginTop: 6 }}>
                  {item.explanation}
                </div>
              </div>
              <div className="news-tags">
                <span className="tag">
                  <bdi>{dict.news.impact}</bdi>: <bdi>{item.impact}</bdi>
                </span>
                <span className={`tag ${item.bias}`}>
                  <bdi>{dict.news.bias}</bdi>: <bdi>{item.bias}</bdi>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
