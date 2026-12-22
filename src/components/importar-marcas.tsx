"use client";

import { useState } from "react";
import Link from "next/link";

type Resumo = {
  total: number;
  criados: number;
  duplicados: number;
  erros: number;
  itens: Array<{
    id: string;
    nome: string;
    idioma: "pt" | "en";
    moeda: "BRL" | "USD";
    site: string | null;
    emailContato: string | null;
    whatsapp: string | null;
    instagram: string | null;
    novo: boolean;
  }>;
};

export function ImportarMarcas() {
  const [entrada, setEntrada] = useState("");
  const [nichoPadrao, setNichoPadrao] = useState("Beleza/Skincare");
  const [idiomaPadrao, setIdiomaPadrao] = useState<"auto" | "pt" | "en">("auto");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [resumo, setResumo] = useState<Resumo | null>(null);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!entrada.trim()) return;
    setCarregando(true);
    setErro(null);
    try {
      const r = await fetch("/api/v1/rastro/importar-marcas", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ entrada, nichoPadrao, idiomaPadrao }),
      });
      const dados = await r.json();
      if (!r.ok) throw new Error(dados?.mensagem || dados?.erro || "Falha ao importar marcas.");
      setResumo(dados);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao importar.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section className="mb-8 rounded-[16px] border border-borda bg-superficie p-5 sm:p-6">
      <div className="mb-4">
        <h2 className="text-[20px] font-semibold">Importar Marcas DTC (Meta Ad Library / Sites / CSV)</h2>
        <p className="mt-1 text-[14px] text-tinta-3">
          Cole uma URL por linha (site da marca, link da Meta Ad Library, <code>@instagram</code>) ou CSV (<code>nome,site,adLibraryUrl,categoria,idioma</code>). O sistema enriquece e-mail, WhatsApp, Instagram, produto e idioma automaticamente.
        </p>
      </div>

      <form onSubmit={enviar} className="space-y-4">
        <textarea
          value={entrada}
          onChange={(e) => setEntrada(e.target.value)}
          rows={5}
          placeholder={"https://suamarcaskincare.com.br\nhttps://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=US&q=glowskin\n@marcagringa"}
          className="w-full rounded-[12px] border border-borda bg-fundo px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-acento/40"
        />

        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label className="mb-1 block text-[12px] font-medium text-tinta-3">Nicho padrão</label>
            <select
              value={nichoPadrao}
              onChange={(e) => setNichoPadrao(e.target.value)}
              className="rounded-[10px] border border-borda bg-fundo px-3 py-2 text-[14px]"
            >
              <option value="Beleza/Skincare">Beleza / Skincare</option>
              <option value="Saúde/Suplementos">Saúde / Suplementos</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[12px] font-medium text-tinta-3">Idioma / Moeda</label>
            <select
              value={idiomaPadrao}
              onChange={(e) => setIdiomaPadrao(e.target.value as "auto" | "pt" | "en")}
              className="rounded-[10px] border border-borda bg-fundo px-3 py-2 text-[14px]"
            >
              <option value="auto">Auto (detectar pelo site)</option>
              <option value="pt">PT-BR (BRL)</option>
              <option value="en">EN (USD)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={carregando || !entrada.trim()}
            className="rounded-[10px] bg-acento px-4 py-2 text-[14px] font-semibold text-white disabled:opacity-50"
          >
            {carregando ? "Importando e enriquecendo..." : "Importar marcas"}
          </button>
        </div>
      </form>

      {erro && <p className="mt-3 text-[14px] text-erro">{erro}</p>}

      {resumo && (
        <div className="mt-5 rounded-[12px] border border-borda bg-fundo p-4 text-[14px]">
          <p className="font-medium">
            Processadas: {resumo.total} · Novas: <span className="text-sucesso">{resumo.criados}</span> · Duplicadas: {resumo.duplicados} · Erros: {resumo.erros}
          </p>
          {resumo.itens.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-[13px] text-tinta-2">
              {resumo.itens.map((it) => (
                <li key={it.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-borda/50 pb-1.5 last:border-0">
                  <span>
                    <Link href={`/negocios/${it.id}`} className="font-semibold text-tinta hover:underline">
                      {it.nome}
                    </Link>{" "}
                    <span className="text-tinta-3">
                      ({it.idioma.toUpperCase()} · {it.moeda}) {it.novo ? "• Novo" : "• Já na esteira"}
                    </span>
                  </span>
                  <span className="text-tinta-3">
                    {[it.emailContato, it.whatsapp, it.instagram].filter(Boolean).join(" · ") || "Sem contato extraído"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
