import "server-only";

import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";

import { db } from "@/lib/db";

const execFileAsync = promisify(execFile);

type RawAd = {
  ad_id: string;
  library_url: string;
  page_id: string;
  page_name: string;
  is_active: boolean;
  start_date: string | null;
  days_running: number | null;
  variants: number;
  format: string | null;
  body: string;
  title: string;
  cta: string;
  link_url: string;
  images: string[];
  videos: string[];
};

export type MarcaMinerada = {
  pageId: string;
  nome: string;
  site: string | null;
  adLibraryUrl: string;
  qtdAnuncios: number;
  maxDiasAtivos: number;
  pctEstaticos: number;
  temFocoDesconto: boolean;
  produtoAlvo: string | null;
  notaOportunidade: number;
  diagnosticoAds: string;
  jaNaEsteira: boolean;
};

const DOMINIOS_IGNORAR = [
  "facebook.com",
  "fb.com",
  "instagram.com",
  "wa.me",
  "whatsapp.com",
  "mercadolivre.com",
  "mercadolibre.com",
  "shopee.com",
  "amazon.com",
  "shein.com",
  "tiktok.com",
  "youtube.com",
  "linktr.ee",
  "beacons.ai",
];

const GIGANTES = [
  "nivea",
  "l'oréal",
  "loreal",
  "cerave",
  "natura",
  "boticário",
  "boticario",
  "avon",
  "eudora",
  "growth",
  "ag1",
  "neutrogena",
  "la roche",
  "vichy",
  "garnier",
  "pantene",
  "dove",
  "nordstrom",
  "sephora",
  "ulta",
  "walmart",
  "target",
  "macys",
];

function ehPlaceholderMeta(s: string) {
  return /\{\{|\}\}|product[._](name|brand|description|price)/i.test(s);
}

function extrairSiteLimpo(url: string): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./i, "").toLowerCase();
    if (DOMINIOS_IGNORAR.some((d) => host === d || host.endsWith("." + d))) return null;
    return `${u.protocol}//${u.hostname}`;
  } catch {
    return null;
  }
}

export async function buscarMarcasMetaAds(opts: {
  termo: string;
  pais: "BR" | "US" | "GB";
  idioma: "pt" | "en";
  limite?: number;
}): Promise<{ totalAnuncios: number; totalMarcas: number; marcas: MarcaMinerada[] }> {
  const limite = Math.min(150, Math.max(20, opts.limite ?? 80));
  const tmpFile = path.join(process.cwd(), "dados", `tmp-meta-${Date.now()}.json`);
  const scriptPath = path.join(process.cwd(), "scripts", "ad-library", "scrape.mjs");

  let ads: RawAd[] = [];
  try {
    await execFileAsync(
      process.execPath,
      [
        scriptPath,
        "--q",
        opts.termo,
        "--country",
        opts.pais,
        "--lang",
        opts.idioma,
        "--max",
        String(limite),
        "--out",
        tmpFile,
      ],
      { cwd: process.cwd(), timeout: 180_000 },
    );

    if (fs.existsSync(tmpFile)) {
      const parsed = JSON.parse(fs.readFileSync(tmpFile, "utf8")) as { ads?: RawAd[] };
      ads = parsed.ads ?? [];
    }
  } finally {
    if (fs.existsSync(tmpFile)) {
      try {
        fs.unlinkSync(tmpFile);
      } catch {
        /* ignora */
      }
    }
  }

  const porMarca = new Map<string, RawAd[]>();
  for (const ad of ads) {
    const key = ad.page_id || ad.page_name;
    if (!key) continue;
    const nomeLower = (ad.page_name || "").toLowerCase();
    if (GIGANTES.some((g) => nomeLower.includes(g))) continue;
    const list = porMarca.get(key) ?? [];
    list.push(ad);
    porMarca.set(key, list);
  }

  const existentes = await db.negocio.findMany({
    select: { nome: true, site: true },
  });
  const nomesSet = new Set(existentes.map((e) => e.nome.toLowerCase()));
  const sitesSet = new Set(existentes.map((e) => (e.site || "").toLowerCase()).filter(Boolean));

  const marcas: MarcaMinerada[] = [];

  for (const [pageId, lista] of porMarca.entries()) {
    const nome = lista[0]?.page_name?.trim() || "Marca DTC";
    const qtdAnuncios = lista.length;
    const maxDiasAtivos = Math.max(...lista.map((a) => a.days_running ?? 0), 0);

    const estaticos = lista.filter((a) => !a.videos?.length && (a.format === "IMAGE" || a.format === "MULTI_IMAGES" || a.images?.length > 0)).length;
    const pctEstaticos = Math.round((estaticos / Math.max(1, qtdAnuncios)) * 100);

    const textos = lista.map((a) => `${a.title} ${a.body}`.toLowerCase()).join(" ");
    const temFocoDesconto = /\b(off|cupom|coupon|desconto|discount|frete gr[aá]tis|free shipping|parcel|promo)\b/i.test(textos);

    const site = lista.map((a) => extrairSiteLimpo(a.link_url)).find(Boolean) ?? null;
    const adLibraryUrl = `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=${opts.pais}&view_all_page_id=${encodeURIComponent(pageId)}&search_type=page`;
    const produtoAlvo =
      lista.find((a) => a.title?.trim() && !ehPlaceholderMeta(a.title))?.title?.trim().slice(0, 80) || opts.termo;

    let nota = 20;
    if (qtdAnuncios >= 3 && qtdAnuncios <= 25) nota += 25;
    else if (qtdAnuncios >= 2) nota += 10;
    if (maxDiasAtivos >= 14) nota += 25;
    else if (maxDiasAtivos >= 7) nota += 10;
    if (site) nota += 15;
    if (pctEstaticos >= 50) nota += 10;
    if (temFocoDesconto) nota += 5;
    nota = Math.min(100, nota);

    const partesDiag: string[] = [];
    if (opts.idioma === "en") {
      partesDiag.push(`${qtdAnuncios} active ads sampled (up to ${maxDiasAtivos}d running)`);
      if (pctEstaticos >= 50) partesDiag.push(`${pctEstaticos}% static/catalog`);
      if (temFocoDesconto) partesDiag.push("discount-heavy copy without pain/curiosity hooks");
      else partesDiag.push("opportunity to test 3-second UGC hooks");
    } else {
      partesDiag.push(`${qtdAnuncios} anúncios na amostra (até ${maxDiasAtivos} dias no ar)`);
      if (pctEstaticos >= 50) partesDiag.push(`${pctEstaticos}% estáticos/catálogo`);
      if (temFocoDesconto) partesDiag.push("copy focado em desconto/cupom sem ângulos Dor/Curiosidade/Mito");
      else partesDiag.push("sem variação visível de hooks nos 3s iniciais");
    }

    const jaNaEsteira = nomesSet.has(nome.toLowerCase()) || (site ? sitesSet.has(site.toLowerCase()) : false);

    marcas.push({
      pageId,
      nome,
      site,
      adLibraryUrl,
      qtdAnuncios,
      maxDiasAtivos,
      pctEstaticos,
      temFocoDesconto,
      produtoAlvo,
      notaOportunidade: nota,
      diagnosticoAds: partesDiag.join(" · "),
      jaNaEsteira,
    });
  }

  marcas.sort((a, b) => b.notaOportunidade - a.notaOportunidade || b.maxDiasAtivos - a.maxDiasAtivos);

  return {
    totalAnuncios: ads.length,
    totalMarcas: marcas.length,
    marcas,
  };
}
