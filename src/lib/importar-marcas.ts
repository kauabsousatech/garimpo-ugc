import "server-only";

import { db } from "@/lib/db";
import { registrarEvento, type Autor } from "@/lib/negocios";
import { normalizarNumero } from "@/lib/telefone";

export type OpcoesImportacao = {
  nichoPadrao?: string;
  idiomaPadrao?: "auto" | "pt" | "en";
};

export type ItemImportado = {
  id: string;
  nome: string;
  idioma: "pt" | "en";
  moeda: "BRL" | "USD";
  site: string | null;
  emailContato: string | null;
  whatsapp: string | null;
  instagram: string | null;
  novo: boolean;
};

export type ResultadoImportacao = {
  total: number;
  criados: number;
  duplicados: number;
  erros: number;
  itens: ItemImportado[];
};

const EMAIL_IGNORAR = /\.(png|jpe?g|webp|gif|svg|css|js)|@(sentry|wix|example|domain|email)\./i;

function limparHtml(s: string) {
  return s.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}

function normalizarUrl(u: string): string {
  const t = u.trim();
  if (!t) return "";
  if (/^https?:\/\//i.test(t)) return t;
  return `https://${t}`;
}

function extrairNomeDoDominio(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./i, "");
    const base = host.split(".")[0] || host;
    return base.charAt(0).toUpperCase() + base.slice(1);
  } catch {
    return url.slice(0, 60);
  }
}

function detectarIdioma(url: string | null, html: string, override?: "auto" | "pt" | "en"): "pt" | "en" {
  if (override === "pt" || override === "en") return override;
  if (url && /\.br(\/|$)/i.test(url)) return "pt";
  if (/<html[^>]*\blang=["']?pt/i.test(html)) return "pt";
  if (/\b(compre|carrinho|frete|whatsapp|brasil|loja|skincare|suplemento)\b/i.test(html)) return "pt";
  return "en";
}

async function enriquecerSite(url: string) {
  const res = await fetch(url, {
    headers: { "user-agent": "Mozilla/5.0 (compatible; GarimpoUGC/1.0)" },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();

  const ogNome = html.match(/<meta[^>]+property=["']og:site_name["'][^>]+content=["']([^"']+)["']/i)?.[1];
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];
  const nome = limparHtml(ogNome || title || "").split(/[|\-–—]/)[0]?.trim() || null;

  const metaDesc = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)?.[1];
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
  const produtoAlvo = limparHtml(metaDesc || h1 || "").slice(0, 140) || null;

  const mailto = html.match(/mailto:([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i)?.[1];
  const emails = [...html.matchAll(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g)]
    .map((m) => m[0])
    .filter((e) => !EMAIL_IGNORAR.test(e));
  const emailContato = (mailto && !EMAIL_IGNORAR.test(mailto) ? mailto : emails[0]) ?? null;

  const waMatch =
    html.match(/https?:\/\/(?:api\.)?wa\.me\/(\d{10,15})/i)?.[1] ??
    html.match(/https?:\/\/api\.whatsapp\.com\/send\?[^"'\s]*phone=(\d{10,15})/i)?.[1];
  const whatsapp = waMatch ? normalizarNumero(waMatch) : null;

  const igMatch = html.match(/https?:\/\/(?:www\.)?instagram\.com\/([a-zA-Z0-9_.]{2,30})/i)?.[1];
  const instagram = igMatch && !["p", "reel", "reels", "explore", "stories"].includes(igMatch.toLowerCase()) ? `@${igMatch}` : null;

  return { html, nome, produtoAlvo, emailContato, whatsapp, instagram };
}

type LinhaParsed = {
  nome?: string;
  site?: string;
  adLibraryUrl?: string;
  categoria?: string;
  instagram?: string;
  idioma?: "pt" | "en";
  diagnosticoAds?: string;
  produtoAlvo?: string;
  qtdAnunciosAtivos?: number;
};

function parseLinha(raw: string): LinhaParsed | null {
  const linha = raw.trim();
  if (!linha || linha.startsWith("#")) return null;

  if (linha.includes(",") && !linha.startsWith("http")) {
    const [nome, site, adLibraryUrl, categoria, idioma, diagnosticoAds, produtoAlvo, qtdRaw] = linha.split(",").map((p) => p.trim());
    const qtd = qtdRaw ? Number.parseInt(qtdRaw, 10) : NaN;
    return {
      nome: nome || undefined,
      site: site ? normalizarUrl(site) : undefined,
      adLibraryUrl: adLibraryUrl || undefined,
      categoria: categoria || undefined,
      idioma: idioma === "en" || idioma === "pt" ? idioma : undefined,
      diagnosticoAds: diagnosticoAds || undefined,
      produtoAlvo: produtoAlvo || undefined,
      qtdAnunciosAtivos: Number.isFinite(qtd) && qtd >= 0 ? qtd : undefined,
    };
  }

  if (linha.startsWith("@")) {
    return { instagram: linha, nome: linha.slice(1) };
  }

  const url = normalizarUrl(linha);
  if (/facebook\.com\/ads\/library/i.test(url)) {
    const q = new URL(url).searchParams.get("q") || "Marca Ad Library";
    return { adLibraryUrl: url, nome: q };
  }

  return { site: url, nome: extrairNomeDoDominio(url) };
}

export async function importarMarcasEmLote(
  entrada: string,
  opcoes: OpcoesImportacao = {},
  autor: Autor = { agente: "RASTRO" },
): Promise<ResultadoImportacao> {
  const linhas = entrada
    .split(/\r?\n/)
    .map(parseLinha)
    .filter((x): x is LinhaParsed => Boolean(x));

  const itens: ItemImportado[] = [];
  let criados = 0;
  let duplicados = 0;
  let erros = 0;

  for (const item of linhas) {
    try {
      let nome = item.nome || "Marca DTC";
      let produtoAlvo: string | null = null;
      let emailContato: string | null = null;
      let whatsapp: string | null = null;
      let instagram = item.instagram ?? null;
      let html = "";

      if (item.site) {
        try {
          const enr = await enriquecerSite(item.site);
          html = enr.html;
          if (enr.nome && (!item.nome || item.nome === extrairNomeDoDominio(item.site))) nome = enr.nome;
          produtoAlvo = enr.produtoAlvo;
          emailContato = enr.emailContato;
          whatsapp = enr.whatsapp;
          if (!instagram && enr.instagram) instagram = enr.instagram;
        } catch {
          // Site inacessível ou timeout: segue com os dados básicos
        }
      }

      const idioma = item.idioma ?? detectarIdioma(item.site ?? null, html, opcoes.idiomaPadrao);
      const moeda: "BRL" | "USD" = idioma === "en" ? "USD" : "BRL";
      const categoria = item.categoria || opcoes.nichoPadrao || "Beleza/Skincare";

      const existente = await db.negocio.findFirst({
        where: {
          OR: [
            ...(item.site ? [{ site: item.site }] : []),
            ...(instagram ? [{ instagram }] : []),
            ...(emailContato ? [{ emailContato }] : []),
            { nome },
          ],
        },
        select: { id: true, nome: true, idioma: true, moeda: true, site: true, emailContato: true, whatsapp: true, instagram: true },
      });

      if (existente) {
        duplicados++;
        itens.push({
          id: existente.id,
          nome: existente.nome,
          idioma: (existente.idioma as "pt" | "en") || idioma,
          moeda: (existente.moeda as "BRL" | "USD") || moeda,
          site: existente.site,
          emailContato: existente.emailContato,
          whatsapp: existente.whatsapp,
          instagram: existente.instagram,
          novo: false,
        });
        continue;
      }

      const criado = await db.negocio.create({
        data: {
          nome,
          site: item.site ?? null,
          instagram,
          emailContato,
          whatsapp,
          categoria,
          idioma,
          moeda,
          adLibraryUrl: item.adLibraryUrl ?? null,
          produtoAlvo:
            (item.produtoAlvo && !/\{\{|\}\}/.test(item.produtoAlvo) ? item.produtoAlvo : null) || produtoAlvo,
          diagnosticoAds: item.diagnosticoAds ?? null,
          qtdAnunciosAtivos: item.qtdAnunciosAtivos ?? null,
          origem: "importacao_ugc",
          etapa: "ENCONTRADO",
        },
      });

      await registrarEvento({
        negocioId: criado.id,
        ...autor,
        tipo: "BUSCA",
        texto: `Marca DTC importada (${idioma.toUpperCase()} · ${categoria})${item.adLibraryUrl ? " via Meta Ad Library" : ""}`,
      });

      criados++;
      itens.push({
        id: criado.id,
        nome: criado.nome,
        idioma,
        moeda,
        site: criado.site,
        emailContato: criado.emailContato,
        whatsapp: criado.whatsapp,
        instagram: criado.instagram,
        novo: true,
      });
    } catch {
      erros++;
    }
  }

  return { total: linhas.length, criados, duplicados, erros, itens };
}
