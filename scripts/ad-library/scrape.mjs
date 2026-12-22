#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const argv = process.argv.slice(2);
const arg = (k, d) => {
  const i = argv.indexOf("--" + k);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : d;
};

const q = arg("q", "");
const pageId = arg("page-id", "");
const country = arg("country", "BR");
const status = arg("status", "active");
const lang = arg("lang", "");
const max = Math.min(200, Math.max(10, parseInt(arg("max", "80"), 10) || 80));
const outFile = arg("out", "");

if (!q && !pageId) {
  console.error("Falta --q ou --page-id");
  process.exit(1);
}

function buildUrl() {
  const params = new URLSearchParams({
    active_status: status,
    ad_type: "all",
    country,
    media_type: "all",
  });
  if (lang) params.set("content_languages[0]", lang);
  if (pageId) {
    params.set("view_all_page_id", pageId);
    params.set("search_type", "page");
  } else {
    params.set("q", `"${q.replace(/"/g, "")}"`);
    params.set("search_type", "keyword_exact_phrase");
  }
  return `https://www.facebook.com/ads/library/?${params.toString()}&sort_data[direction]=desc&sort_data[mode]=total_impressions`;
}

const ads = new Map();

function walk(node) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) return node.forEach(walk);
  if (node.ad_archive_id && node.snapshot) addAd(node);
  for (const k in node) walk(node[k]);
}

const imgUrl = (x) =>
  (typeof x === "string" ? x : x && (x.original_image_url || x.resized_image_url || x.watermarked_resized_image_url)) || null;

function addAd(a) {
  const s = a.snapshot || {};
  const cards = s.cards || [];
  const c0 = cards[0] || {};
  const id = String(a.ad_archive_id);
  const prev = ads.get(id);
  const startMs = a.start_date ? a.start_date * 1000 : null;
  const endMs = a.end_date && !a.is_active ? a.end_date * 1000 : null;
  const days = startMs ? Math.max(1, Math.round(((endMs || Date.now()) - startMs) / 86_400_000)) : null;

  const row = {
    ad_id: id,
    library_url: `https://www.facebook.com/ads/library/?id=${id}`,
    page_id: String(a.page_id || s.page_id || ""),
    page_name: a.page_name || s.page_name || "",
    is_active: Boolean(a.is_active),
    start_date: startMs ? new Date(startMs).toISOString().slice(0, 10) : null,
    days_running: days,
    variants: a.collation_count || 1,
    format: s.display_format || null,
    body: (s.body && s.body.text) || c0.body || "",
    title: s.title || c0.title || "",
    cta: s.cta_text || c0.cta_text || "",
    link_url: s.link_url || c0.link_url || "",
    images: [...new Set([...(s.images || []), ...cards].map(imgUrl).filter(Boolean))],
    videos: [...new Set([...(s.videos || []), ...cards].map((v) => v.video_hd_url || v.video_sd_url).filter(Boolean))],
  };

  if (prev) {
    for (const k in row) {
      if (row[k] == null || row[k] === "" || (Array.isArray(row[k]) && !row[k].length)) {
        row[k] = prev[k];
      }
    }
  }
  ads.set(id, row);
}

function parseText(t) {
  if (!t || !t.includes("ad_archive_id")) return;
  for (const line of t.replace(/^for \(;;\);/, "").split("\n")) {
    try {
      walk(JSON.parse(line));
    } catch {
      /* ignora linhas que não são JSON puro */
    }
  }
}

(async () => {
  const url = buildUrl();
  const browser = await chromium.launch({
    headless: true,
    args: ["--disable-blink-features=AutomationControlled"],
  });
  const ctx = await browser.newContext({
    locale: lang === "en" ? "en-US" : "pt-BR",
    viewport: { width: 1366, height: 900 },
  });
  const page = await ctx.newPage();

  page.on("response", async (r) => {
    try {
      if (r.url().includes("/api/graphql")) parseText(await r.text());
    } catch {
      /* resposta cancelada */
    }
  });

  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
  await page.waitForTimeout(4000);

  const scripts = await page.$$eval('script[type="application/json"]', (els) =>
    els.map((e) => e.textContent || "").filter((t) => t.includes("ad_archive_id")),
  );
  for (const s of scripts) {
    try {
      walk(JSON.parse(s));
    } catch {
      /* ignora */
    }
  }

  let stale = 0;
  let last = -1;
  const limite = () => (ads.size === 0 ? 10 : 6);
  while (ads.size < max && stale < limite()) {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2200);
    if (ads.size === last) stale++;
    else {
      stale = 0;
      last = ads.size;
    }
  }

  const out = [...ads.values()].slice(0, max);
  const target = outFile || path.join(process.cwd(), "dados", `meta-${Date.now()}.json`);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, JSON.stringify({ total: out.length, ads: out }, null, 2), "utf8");
  console.log(`OK ${out.length} ads -> ${target}`);

  await page.close();
  await browser.close();
  process.exit(0);
})().catch((e) => {
  console.error("ERRO:", e.message);
  process.exit(1);
});
