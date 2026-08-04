const API_BASE = "http://localhost:8010";

const FALLBACK_PRICES = [
  { symbol: "NQUSD", label: "Nasdaq 100", price: 19862.4, change_pct: 0.34, bias: "bullish" },
  { symbol: "XAUUSD", label: "Gold", price: 2391.8, change_pct: 0.21, bias: "bullish" },
  { symbol: "ESUSD", label: "S&P 500", price: 5537.1, change_pct: -0.08, bias: "neutral" },
  { symbol: "BTCUSD", label: "Bitcoin", price: 63710.0, change_pct: -0.42, bias: "bearish" },
];

const FALLBACK_BIAS = FALLBACK_PRICES.map((p) => ({
  symbol: p.symbol, label: p.label, day_bias: p.bias,
  swing_bias: p.change_pct > 0 ? "bullish" : p.change_pct < 0 ? "bearish" : "neutral",
}));

const FALLBACK_NEWS = [
  { asset: "NQUSD", source: "Reuters", headline: "Fed officials signal openness to a rate cut if inflation keeps cooling", impact: "high", sentiment: "positive", bias: "bullish", explanation: "Lower rate expectations tend to lift growth-sensitive tech names." },
  { asset: "XAUUSD", source: "Bloomberg", headline: "Gold demand climbs as central banks continue record bullion purchases", impact: "medium", sentiment: "positive", bias: "bullish", explanation: "Sustained official-sector buying supports a steady bid under gold." },
];

const FALLBACK_CALENDAR = [
  { time: "08:30", country: "US", event: "Non-Farm Payrolls", importance: "high", forecast: "180K", prior: "175K" },
  { time: "14:00", country: "US", event: "FOMC Rate Decision", importance: "high", forecast: "5.25%-5.50%", prior: "5.25%-5.50%" },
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
  renderBias(window.__lastBias || FALLBACK_BIAS);
  renderNews(window.__lastNews || FALLBACK_NEWS);
  renderCalendar(window.__lastCalendar || FALLBACK_CALENDAR);
}

function initLangToggle() {
  document.querySelectorAll(".lang-toggle button").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
}

function renderTickerCards(prices) {
  window.__lastPrices = prices;
  const el = document.getElementById("ticker-cards");
  if (!el) return;
  el.innerHTML = prices
    .map((p) => {
      const dir = p.change_pct > 0 ? "up" : p.change_pct < 0 ? "down" : "flat";
      const arrow = p.change_pct > 0 ? "▲" : p.change_pct < 0 ? "▼" : "•";
      return `
      <div class="ticker-card">
        <div class="sym">${p.symbol}</div>
        <div class="label">${p.label}</div>
        <div class="px">${p.price.toLocaleString()}</div>
        <div class="chg ${dir}">${arrow} ${Math.abs(p.change_pct).toFixed(2)}%</div>
        <div class="bias-pill ${p.bias}">${p.bias.toUpperCase()}</div>
      </div>`;
    })
    .join("");
}

function renderBias(items) {
  window.__lastBias = items;
  const body = document.getElementById("bias-body");
  if (!body) return;
  body.innerHTML = items
    .map(
      (b) => `
    <tr>
      <td class="strong">${b.symbol} <span style="color:var(--ink-faint); font-weight:400;">— ${b.label}</span></td>
      <td><span class="bias-pill ${b.day_bias}">${b.day_bias.toUpperCase()}</span></td>
      <td><span class="bias-pill ${b.swing_bias}">${b.swing_bias.toUpperCase()}</span></td>
    </tr>`
    )
    .join("");
}

function renderNews(items) {
  window.__lastNews = items;
  const grid = document.getElementById("dash-news-grid");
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

function renderCalendar(items) {
  window.__lastCalendar = items;
  const body = document.getElementById("calendar-body");
  if (!body) return;
  body.innerHTML = items
    .map(
      (c) => `
    <tr>
      <td>${c.time}</td>
      <td>${c.country}</td>
      <td class="strong">${c.event}</td>
      <td><span class="imp ${c.importance}">${get(i18nData, "dashboard.importance_" + c.importance) || c.importance}</span></td>
      <td>${c.forecast}</td>
      <td>${c.prior}</td>
    </tr>`
    )
    .join("");
}

async function loadPricesAndBias() {
  try {
    const [pRes, bRes] = await Promise.all([
      fetch(`${API_BASE}/api/prices`, { signal: AbortSignal.timeout(4000) }),
      fetch(`${API_BASE}/api/bias-summary`, { signal: AbortSignal.timeout(4000) }),
    ]);
    if (!pRes.ok || !bRes.ok) throw new Error("bad response");
    renderTickerCards(await pRes.json());
    renderBias(await bRes.json());
  } catch {
    renderTickerCards(FALLBACK_PRICES);
    renderBias(FALLBACK_BIAS);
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

async function loadCalendar() {
  try {
    const res = await fetch(`${API_BASE}/api/calendar`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error("bad response");
    renderCalendar(await res.json());
  } catch {
    renderCalendar(FALLBACK_CALENDAR);
  }
}

(async function init() {
  initLangToggle();
  const savedLang = localStorage.getItem("fiper-alpha-lang") || "en";
  await setLanguage(savedLang);
  loadPricesAndBias();
  loadNews();
  loadCalendar();
  setInterval(loadPricesAndBias, 5000);
  setInterval(loadNews, 45000);
})();
