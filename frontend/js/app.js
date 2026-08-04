const API_BASE = "http://localhost:8010";

const FALLBACK_PRICES = [
  { symbol: "NQUSD", label: "Nasdaq 100", price: 19862.4, change_pct: 0.34, bias: "bullish" },
  { symbol: "XAUUSD", label: "Gold", price: 2391.8, change_pct: 0.21, bias: "bullish" },
  { symbol: "ESUSD", label: "S&P 500", price: 5537.1, change_pct: -0.08, bias: "neutral" },
  { symbol: "BTCUSD", label: "Bitcoin", price: 63710.0, change_pct: -0.42, bias: "bearish" },
];

const FALLBACK_NEWS = [
  { asset: "NQUSD", source: "Reuters", headline: "Fed officials signal openness to a rate cut if inflation keeps cooling", impact: "high", sentiment: "positive", bias: "bullish", explanation: "Lower rate expectations tend to lift growth-sensitive tech names." },
  { asset: "XAUUSD", source: "Bloomberg", headline: "Gold demand climbs as central banks continue record bullion purchases", impact: "medium", sentiment: "positive", bias: "bullish", explanation: "Sustained official-sector buying supports a steady bid under gold." },
  { asset: "BTCUSD", source: "Reuters", headline: "Bitcoin ETF inflows accelerate for a fifth straight week", impact: "medium", sentiment: "positive", bias: "bullish", explanation: "Consistent ETF inflows signal durable institutional demand." },
];

let i18nData = {};

function get(obj, path) {
  return path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = get(i18nData, el.getAttribute("data-i18n"));
    if (typeof value === "string") el.textContent = value;
  });
  document.title = get(i18nData, "meta.title") || document.title;

  renderList("before-list", get(i18nData, "problem.before_items"));
  renderList("after-list", get(i18nData, "problem.after_items"));
  renderList("pricing-features", get(i18nData, "pricing.features"));
  renderFooterLinks(get(i18nData, "footer.links"));
}

function renderList(id, items) {
  const el = document.getElementById(id);
  if (!el || !items) return;
  el.innerHTML = items.map((i) => `<li>${i}</li>`).join("");
}

function renderFooterLinks(links) {
  const el = document.getElementById("footer-links");
  if (!el || !links) return;
  el.innerHTML = links.map((l) => `<a href="#">${l}</a>`).join("");
}

async function setLanguage(lang) {
  const res = await fetch(`i18n/${lang}.json`);
  i18nData = await res.json();
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll(".lang-toggle button").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  localStorage.setItem("fiper-alpha-lang", lang);
  applyTranslations();
  renderNews(window.__lastNews || FALLBACK_NEWS, lang);
}

function initLangToggle() {
  document.querySelectorAll(".lang-toggle button").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
}

function renderTicker(prices) {
  const track = document.getElementById("ticker-track");
  if (!track) return;
  const doubled = [...prices, ...prices];
  track.innerHTML = doubled
    .map((p) => {
      const dir = p.change_pct > 0 ? "up" : p.change_pct < 0 ? "down" : "";
      const arrow = p.change_pct > 0 ? "▲" : p.change_pct < 0 ? "▼" : "•";
      return `<span class="tick"><b>${p.symbol}</b> ${p.price.toLocaleString()} <span class="${dir}">${arrow} ${Math.abs(p.change_pct).toFixed(2)}%</span></span>`;
    })
    .join("");
}

function renderNews(items, lang) {
  window.__lastNews = items;
  const grid = document.getElementById("news-grid");
  if (!grid) return;
  const impactLabel = get(i18nData, "news.impact") || "Impact";
  const biasLabel = get(i18nData, "news.bias") || "Bias";
  grid.innerHTML = items
    .map(
      (n) => `
    <div class="news-card">
      <div>
        <div class="news-asset">${n.asset}</div>
        <div class="news-source">${n.source}</div>
      </div>
      <div>
        <div class="news-headline">${n.headline}</div>
        <div style="color:var(--ink-faint); font-size:.82rem; margin-top:6px;">${n.explanation || ""}</div>
      </div>
      <div class="news-tags">
        <span class="tag"><bdi>${impactLabel}</bdi>: <bdi>${n.impact}</bdi></span>
        <span class="tag ${n.bias}"><bdi>${biasLabel}</bdi>: <bdi>${n.bias}</bdi></span>
      </div>
    </div>`
    )
    .join("");
}

async function loadTicker() {
  try {
    const res = await fetch(`${API_BASE}/api/prices`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error("bad response");
    renderTicker(await res.json());
  } catch {
    renderTicker(FALLBACK_PRICES);
  }
}

async function loadNews() {
  try {
    const res = await fetch(`${API_BASE}/api/news`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error("bad response");
    renderNews(await res.json());
  } catch {
    renderNews(FALLBACK_NEWS);
  }
}

(async function init() {
  initLangToggle();
  const savedLang = localStorage.getItem("fiper-alpha-lang") || "en";
  await setLanguage(savedLang);
  loadTicker();
  loadNews();
  setInterval(loadTicker, 6000);
})();
