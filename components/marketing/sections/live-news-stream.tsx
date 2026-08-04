"use client";

import { useState } from "react";
import type { MarketingDictionary } from "@/lib/marketing/dictionaries";
import type { NewsItem } from "@/types/market";

export function LiveNewsStream({ copy, news }: { copy: MarketingDictionary; news: NewsItem[] }) {
  const [paused, setPaused] = useState(false);
  const stream = [...news, ...news];
  return (
    <section className="phase-section news-stream-section" id="news" aria-labelledby="news-stream-title">
      <div className="phase-shell">
        <header className="phase-heading stream-heading">
          <div>
            <p className="phase-eyebrow">{copy.news.eyebrow}</p>
            <h2 id="news-stream-title">{copy.news.title}</h2>
          </div>
          <div><p>{copy.news.body}</p><button className="stream-control" type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused}><span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>{paused ? copy.news.play : copy.news.pause}</button></div>
        </header>
      </div>
      <div className={`news-rail ${paused ? "is-paused" : ""}`}>
        <div className="news-track">
          {stream.map((item, index) => (
            <article className="stream-story" key={`${item.asset}-${index}`} aria-hidden={index >= news.length}>
              <div className="stream-story-meta"><span className={`live-dot ${item.impact}`} /> <b>{item.asset}</b><span>{item.source}</span><time>{String(8 + (index % 4)).padStart(2, "0")}:{String(12 + index * 7).slice(-2)}</time></div>
              <h3>{item.headline}</h3>
              <p>{item.explanation}</p>
              <footer><span className={item.bias}>{item.bias}</span><span>{copy.shared.confidence} {item.confidence}%</span><span>{copy.shared.intraday}</span></footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
