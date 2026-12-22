"use client";

import { Globe, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type ResultadoApi = {
  ok?: boolean;
  erro?: string;
  resultado?: {
    jaTinhaSiteProprio: boolean;
    siteEncontrado: string | null;
    confianca: "alta" | "media" | "baixa" | null;
    motivos: string[];
    instagramEncontrado: string | null;
  };
};

export function BotaoVerificarSite({ negocioId }: { negocioId: string }) {
  const router = useRouter();
  const [carregando, setCarregando] = useState(false);
  const [feedback, setFeedback] = useState<{ tipo: "ok" | "neutro" | "erro"; texto: string } | null>(null);

  async function verificar() {
    if (carregando) return;
    setCarregando(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/v1/negocios/${negocioId}/verificar-site`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ salvar: true }),
      });
      const data = (await res.json().catch(() => null)) as ResultadoApi | null;
      if (!res.ok || !data?.ok || !data.resultado) {
        setFeedback({ tipo: "erro", texto: data?.erro || "Erro ao verificar site." });
        return;
      }

      const r = data.resultado;
      if (r.jaTinhaSiteProprio) {
        setFeedback({ tipo: "neutro", texto: `Já possui domínio próprio: ${r.siteEncontrado}` });
      } else if (r.siteEncontrado) {
        setFeedback({
          tipo: "ok",
          texto: `Site encontrado (${r.confianca}): ${r.siteEncontrado}`,
        });
        router.refresh();
      } else if (r.instagramEncontrado) {
        setFeedback({
          tipo: "neutro",
          texto: `Sem domínio próprio. Instagram: ${r.instagramEncontrado}`,
        });
        router.refresh();
      } else {
        setFeedback({ tipo: "neutro", texto: "Nenhum domínio próprio encontrado via DuckDuckGo." });
      }
    } catch {
      setFeedback({ tipo: "erro", texto: "Falha de conexão ao verificar site." });
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button type="button" onClick={verificar} disabled={carregando} className="btn btn-linha">
        {carregando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Globe className="h-4 w-4" />}
        {carregando ? "Verificando..." : "Verificar site"}
      </button>
      {feedback && (
        <span
          className={`max-w-[280px] text-[12px] leading-snug ${
            feedback.tipo === "ok" ? "text-ok" : feedback.tipo === "erro" ? "text-erro" : "text-tinta-3"
          }`}
        >
          {feedback.texto}
        </span>
      )}
    </div>
  );
}
