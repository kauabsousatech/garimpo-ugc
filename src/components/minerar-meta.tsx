"use client";

import { useState } from "react";
import Link from "next/link";

type MarcaMinerada = {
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

type ResultadoBusca = {
  totalAnuncios: number;
  totalMarcas: number;
  marcas: MarcaMinerada[];
};

const SUGESTOES = [
  { label: "Sérum Vitamina C (BR)", termo: "sérum vitamina c", pais: "BR" as const, nicho: "Beleza/Skincare" },
  { label: "Ácido Hialurônico (BR)", termo: "ácido hialurônico", pais: "BR" as const, nicho: "Beleza/Skincare" },
  { label: "Magnésio (BR)", termo: "magnésio", pais: "BR" as const, nicho: "Saúde/Suplementos" },
  { label: "Psyllium (BR)", termo: "psyllium", pais: "BR" as const, nicho: "Saúde/Suplementos" },
  { label: "Vitamin C Serum (US)", termo: "vitamin c serum", pais: "US" as const, nicho: "Beleza/Skincare" },
  { label: "Magnesium Glycinate (US)", termo: "magnesium glycinate", pais: "US" as const, nicho: "Saúde/Suplementos" },
];

export function MinerarMeta() {
  const [termo, setTermo] = useState("sérum vitamina c");
  const [pais, setPais] = useState<"BR" | "US" | "GB">("BR");
  const [nicho, setNicho] = useState("Beleza/Skincare");
  const [limite, setLimite] = useState(80);
  const [buscando, setBuscando] = useState(false);
  const [importando, setImportando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [res, setRes] = useState<ResultadoBusca | null>(null);
  const [selecionadas, setSelecionadas] = useState<Record<string, boolean>>({});
  const [msgImport, setMsgImport] = useState<string | null>(null);

  const idioma = pais === "BR" ? "pt" : "en";

  async function buscar(e: React.FormEvent) {
    e.preventDefault();
    if (!termo.trim()) return;
    setBuscando(true);
    setErro(null);
    setMsgImport(null);
    try {
      const r = await fetch("/api/v1/rastro/minerar-meta", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ termo: termo.trim(), pais, idioma, limite }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d?.mensagem || d?.erro || "Falha ao buscar na Meta Ad Library.");
      setRes(d);
      const initSel: Record<string, boolean> = {};
      for (const m of d.marcas as MarcaMinerada[]) {
        if (!m.jaNaEsteira && m.site) initSel[m.pageId] = true;
      }
      setSelecionadas(initSel);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao minerar anúncios.");
    } finally {
      setBuscando(false);
    }
  }

  async function importarSelecionadas() {
    if (!res) return;
    const alvos = res.marcas.filter((m) => selecionadas[m.pageId]);
    if (!alvos.length) return;
    setImportando(true);
    setMsgImport(null);
    setErro(null);
    try {
      const csv = alvos
        .map((m) =>
          [
            m.nome.replace(/,/g, " "),
            m.site || "",
            m.adLibraryUrl,
            nicho,
            idioma,
            m.diagnosticoAds.replace(/,/g, " "),
            (m.produtoAlvo || "").replace(/,/g, " "),
            String(m.qtdAnuncios),
          ].join(","),
        )
        .join("\n");

      const r = await fetch("/api/v1/rastro/importar-marcas", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ entrada: csv, nichoPadrao: nicho, idiomaPadrao: idioma }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d?.mensagem || d?.erro || "Erro ao importar.");
      setMsgImport(`Importação concluída: ${d.criados} novas marcas enriquecidas e enviadas para a Esteira (${d.duplicados} duplicadas).`);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao importar selecionadas.");
    } finally {
      setImportando(false);
    }
  }

  return (
    <section className="mb-8 rounded-[16px] border border-borda bg-superficie p-5 sm:p-6">
      <div className="mb-4">
        <h2 className="text-[20px] font-semibold">Buscar na Meta Ad Library (automático, sem login)</h2>
        <p className="mt-1 text-[14px] text-tinta-3">
          Puxa anúncios ativos direto da Biblioteca da Meta (~1 min), agrupa por marca, calcula a nota de oportunidade criativa e gera o diagnóstico inicial.
        </p>
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        {SUGESTOES.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => {
              setTermo(s.termo);
              setPais(s.pais);
              setNicho(s.nicho);
            }}
            className="rounded-full border border-borda bg-fundo px-3 py-1 text-[12px] hover:bg-rebaixo"
          >
            {s.label}
          </button>
        ))}
      </div>

      <form onSubmit={buscar} className="grid gap-3 sm:grid-cols-4">
        <input
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          placeholder="Ex.: sérum vitamina c"
          className="campo sm:col-span-2"
        />
        <select value={pais} onChange={(e) => setPais(e.target.value as "BR" | "US" | "GB")} className="campo">
          <option value="BR">Brasil (PT-BR)</option>
          <option value="US">Estados Unidos (EN)</option>
          <option value="GB">Reino Unido (EN)</option>
        </select>
        <div className="flex gap-2">
          <select value={limite} onChange={(e) => setLimite(Number(e.target.value))} className="campo w-24">
            <option value={60}>60 ads</option>
            <option value={80}>80 ads</option>
            <option value={120}>120 ads</option>
          </select>
          <button
            type="submit"
            disabled={buscando || !termo.trim()}
            className="flex-1 rounded-[10px] bg-acento px-4 py-2 text-[14px] font-semibold text-white disabled:opacity-50"
          >
            {buscando ? "Minerando..." : "Buscar"}
          </button>
        </div>
      </form>

      {erro && <p className="mt-3 text-[14px] text-erro">{erro}</p>}

      {res && (
        <div className="mt-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]">
            <span>
              <b>{res.totalAnuncios}</b> anúncios analisados → <b>{res.totalMarcas}</b> marcas encontradas
            </span>
            <div className="flex items-center gap-2">
              <select value={nicho} onChange={(e) => setNicho(e.target.value)} className="campo py-1 text-[13px]">
                <option value="Beleza/Skincare">Beleza / Skincare</option>
                <option value="Saúde/Suplementos">Saúde / Suplementos</option>
              </select>
              <button
                type="button"
                onClick={importarSelecionadas}
                disabled={importando || !Object.values(selecionadas).some(Boolean)}
                className="rounded-[10px] bg-tinta px-4 py-2 text-[13px] font-semibold text-fundo disabled:opacity-50"
              >
                {importando ? "Importando..." : "Importar selecionadas para a Esteira"}
              </button>
            </div>
          </div>

          {msgImport && (
            <div className="rounded-[10px] border border-sucesso/40 bg-sucesso-suave px-4 py-2.5 text-[13px]">
              {msgImport}{" "}
              <Link href="/esteira" className="link font-semibold">
                Abrir Esteira
              </Link>
            </div>
          )}

          <ul className="divide-y divide-linha rounded-[12px] border border-borda bg-fundo">
            {res.marcas.map((m) => (
              <li key={m.pageId} className="flex items-start gap-3 p-3.5 text-[13px]">
                <input
                  type="checkbox"
                  checked={!!selecionadas[m.pageId]}
                  onChange={(e) => setSelecionadas((prev) => ({ ...prev, [m.pageId]: e.target.checked }))}
                  className="mt-1"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[14px]">{m.nome}</span>
                    <span className="rounded-full bg-rebaixo px-2 py-0.5 text-[11px] font-semibold">
                      Nota {m.notaOportunidade}
                    </span>
                    <span className="text-tinta-3">
                      {m.qtdAnuncios} ads · {m.maxDiasAtivos}d no ar · {m.pctEstaticos}% estáticos
                    </span>
                    {m.jaNaEsteira && <span className="text-[11px] font-semibold text-alerta">Já na esteira</span>}
                  </div>
                  <p className="mt-1 text-tinta-2">{m.diagnosticoAds}</p>
                  <div className="mt-1 flex flex-wrap gap-3 text-[12px] text-tinta-3">
                    {m.site ? (
                      <a href={m.site} target="_blank" rel="noopener noreferrer" className="link">
                        {m.site}
                      </a>
                    ) : (
                      <span>Sem loja própria detectada</span>
                    )}
                    <a href={m.adLibraryUrl} target="_blank" rel="noopener noreferrer" className="link">
                      Ver na Ad Library
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
