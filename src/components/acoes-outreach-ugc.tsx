"use client";

import { useState, useTransition } from "react";

import { registrarToqueCadencia } from "@/acoes/operacao";

type Props = {
  negocioId: string;
  nome: string;
  idioma: string;
  emailContato?: string | null;
  instagram?: string | null;
  linkPrevia?: string | null;
  produtoAlvo?: string | null;
  diagnosticoAds?: string | null;
  etapaInicial?: Etapa;
};

type Etapa = "touch1" | "followup1" | "followup2" | "breakup";

const ETAPAS: { id: Etapa; label: string }[] = [
  { id: "touch1", label: "Toque 1" },
  { id: "followup1", label: "D+3 Bump" },
  { id: "followup2", label: "D+7 Valor" },
  { id: "breakup", label: "D+14 Saída" },
];

function contarPalavras(texto: string) {
  return texto.trim().split(/\s+/).filter(Boolean).length;
}

function limparDiagnostico(diagnostico?: string | null) {
  if (!diagnostico) return "";
  return diagnostico.trim().replace(/[.\s]+$/, "");
}

function montarEmail(opts: {
  etapa: Etapa;
  incluirLink: boolean;
  nome: string;
  produto: string;
  idioma: string;
  linkPrevia?: string | null;
  diagnostico?: string | null;
}) {
  const { etapa, incluirLink, nome, produto, idioma, linkPrevia, diagnostico } = opts;
  const en = idioma === "en";
  const diag = limparDiagnostico(diagnostico);
  const temLink = incluirLink && !!linkPrevia;

  if (etapa === "touch1") {
    const assunto = en
      ? temLink
        ? `3 hook ideas for ${nome}`
        : `Quick creative idea for ${produto}`
      : temLink
        ? `3 ideias de hooks para a ${nome}`
        : `Ideia rápida de criativo para ${produto}`;

    if (en) {
      const obs = diag ? ` — ${diag}.` : ".";
      const corpo = temLink
        ? `Hi ${nome} team,\n\nSpotted your active Meta ads for ${produto}${obs} I put together 3 fresh 3-second hook variations built to lift thumbstop rate: ${linkPrevia}\n\nWant me to send over a 25s test ad sample?`
        : `Hi ${nome} team,\n\nSpotted your active Meta ads for ${produto}${obs} I put together 3 fresh 3-second hook variations built to lift thumbstop rate.\n\nMind if I drop the quick preview link here?`;
      return { assunto, texto: corpo };
    }

    const obs = diag ? ` (${diag})` : "";
    const corpo = temLink
      ? `Oi, time da ${nome}!\n\nVi os anúncios ativos de vocês na Meta Ad Library${obs} e montei 3 aberturas (3s) para ${produto} focadas em segurar o scroll: ${linkPrevia}\n\nPosso mandar 1 vídeo-teste de 25s sem compromisso?`
      : `Oi, time da ${nome}!\n\nVi os anúncios ativos de vocês na Meta Ad Library${obs} e montei 3 aberturas (3s) para ${produto} focadas em segurar o scroll.\n\nQuerem que eu mande a prévia aqui?`;
    return { assunto, texto: corpo };
  }

  if (etapa === "followup1") {
    return {
      assunto: en ? `Re: 3 hook ideas for ${nome}` : `Re: 3 ideias de hooks para a ${nome}`,
      texto: en
        ? `Hi ${nome} team,\n\nQuick bump on this — happy to drop the 25s sample for ${produto} if you're testing fresh hooks this month.`
        : `Oi, time da ${nome}!\n\nSó subindo essa mensagem — se vocês estiverem testando criativos novos para ${produto} esse mês, posso mandar o vídeo-teste de 25s.`,
    };
  }

  if (etapa === "followup2") {
    return {
      assunto: en ? `Re: 3 hook ideas for ${nome}` : `Re: 3 ideias de hooks para a ${nome}`,
      texto: en
        ? `Hi ${nome} team,\n\nQuick thought for your ${produto} ads — opening the first 3s on a direct buyer objection tends to hold scroll better than leading with the product shot.${temLink ? `\n\nStill here if useful: ${linkPrevia}` : " Happy to share the 3 hook variations if useful."}`
        : `Oi, time da ${nome}!\n\nUma ideia rápida pros anúncios de ${produto}: abrir os primeiros 3s com uma objeção real do comprador costuma segurar melhor o scroll do que mostrar o frasco logo de cara.${temLink ? `\n\nPrévia aqui se fizer sentido: ${linkPrevia}` : " Se quiser, mando as 3 variações."}`,
    };
  }

  return {
    assunto: en ? `Re: 3 hook ideas for ${nome}` : `Re: 3 ideias de hooks para a ${nome}`,
    texto: en
      ? `Hi ${nome} team,\n\nLooks like creative testing isn't a priority right now — totally fair. I'll close the loop on my end, and feel free to reach out whenever you want fresh hook batches.`
      : `Oi, time da ${nome}!\n\nImagino que testar novos criativos não seja prioridade agora — sem problema! Vou encerrar por aqui, mas se quiser rodar um lote de hooks mais pra frente é só chamar.`,
  };
}

function montarDm(opts: {
  etapa: Etapa;
  incluirLink: boolean;
  nome: string;
  produto: string;
  idioma: string;
  linkPrevia?: string | null;
}) {
  const { etapa, incluirLink, nome, produto, idioma, linkPrevia } = opts;
  const en = idioma === "en";
  const temLink = incluirLink && !!linkPrevia;

  if (etapa === "touch1") {
    if (en) {
      return temLink
        ? `Hey ${nome} team! Spotted your Meta ads and wrote 3 fresh 3s hooks for ${produto}: ${linkPrevia} — want a 25s test ad sample?`
        : `Hey ${nome} team! Spotted your Meta ads and wrote 3 fresh 3s hooks for ${produto}. Mind if I drop the quick preview here?`;
    }
    return temLink
      ? `Oi, time da ${nome}! Vi os anúncios de vocês e montei 3 hooks de 3s pro ${produto}: ${linkPrevia} — querem ver 1 vídeo-teste de 25s?`
      : `Oi, time da ${nome}! Vi os anúncios de vocês e montei 3 hooks de 3s pro ${produto}. Posso mandar a prévia aqui?`;
  }

  if (etapa === "followup1") {
    return en
      ? `Quick bump — happy to send the 25s sample for ${produto} if you're testing new hooks this month!`
      : `Só subindo aqui — se estiverem testando hooks novos pro ${produto} esse mês, posso mandar o vídeo-teste de 25s!`;
  }

  if (etapa === "followup2") {
    return en
      ? `Quick tip for ${produto}: opening the first 3s on a buyer objection beats a product shot on thumbstop. Happy to share the 3 hooks!`
      : `Ideia rápida pro ${produto}: abrir os 3s com uma objeção real costuma segurar mais o scroll do que mostrar o frasco direto. Querem as 3 variações?`;
  }

  return en
    ? `All good if creative testing isn't a focus right now — I'll stop bugging you! Reach out anytime you want fresh hooks.`
    : `Sem problema se criativos não forem foco agora — não vou mais incomodar! Só chamar quando quiserem testar novos hooks.`;
}

export function AcoesOutreachUgc({
  negocioId,
  nome,
  idioma,
  emailContato,
  instagram,
  linkPrevia,
  produtoAlvo,
  diagnosticoAds,
  etapaInicial = "touch1",
}: Props) {
  const en = idioma === "en";
  const produto = produtoAlvo || (en ? "your hero product" : "seu produto principal");
  const [etapa, setEtapa] = useState<Etapa>(etapaInicial);
  const [incluirLink, setIncluirLink] = useState(!!linkPrevia);
  const [registrando, iniciarRegistro] = useTransition();

  const inicial = montarEmail({
    etapa: etapaInicial,
    incluirLink: !!linkPrevia,
    nome,
    produto,
    idioma,
    linkPrevia,
    diagnostico: diagnosticoAds,
  });

  const [assunto, setAssunto] = useState(inicial.assunto);
  const [texto, setTexto] = useState(inicial.texto);
  const [dmTexto, setDmTexto] = useState(
    montarDm({ etapa: etapaInicial, incluirLink: !!linkPrevia, nome, produto, idioma, linkPrevia }),
  );
  const [status, setStatus] = useState<string | null>(null);

  const igHandle = (instagram || "")
    .replace(/^@/, "")
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/\/.*$/, "");

  function aplicarTemplate(novaEtapa: Etapa, novoIncluirLink: boolean) {
    setEtapa(novaEtapa);
    setIncluirLink(novoIncluirLink);
    const email = montarEmail({
      etapa: novaEtapa,
      incluirLink: novoIncluirLink,
      nome,
      produto,
      idioma,
      linkPrevia,
      diagnostico: diagnosticoAds,
    });
    setAssunto(email.assunto);
    setTexto(email.texto);
    setDmTexto(
      montarDm({ etapa: novaEtapa, incluirLink: novoIncluirLink, nome, produto, idioma, linkPrevia }),
    );
    setStatus(null);
  }

  async function copiarRascunho() {
    const labelAssunto = en ? "Subject" : "Assunto";
    await navigator.clipboard.writeText(`${labelAssunto}: ${assunto}\n\n${texto}`);
    setStatus("Rascunho copiado para a área de transferência.");
  }

  function abrirNoGmail() {
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailContato || "")}&su=${encodeURIComponent(assunto)}&body=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function copiarDm() {
    await navigator.clipboard.writeText(dmTexto);
    setStatus("DM copiada para a área de transferência.");
  }

  async function copiarDmEAbrirIg() {
    await navigator.clipboard.writeText(dmTexto);
    setStatus("DM copiada para a área de transferência.");
    if (igHandle) window.open(`https://instagram.com/${igHandle}`, "_blank", "noopener,noreferrer");
  }

  if (!emailContato && !igHandle) return null;

  const palavrasEmail = contarPalavras(texto);
  const palavrasDm = contarPalavras(dmTexto);

  return (
    <section className="mt-6 rounded-[14px] border border-borda bg-superficie p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[15px] font-semibold">Outreach UGC ({idioma.toUpperCase()})</h3>
        {linkPrevia && (
          <label className="flex cursor-pointer items-center gap-1.5 text-[12px] text-tinta-2">
            <input
              type="checkbox"
              checked={incluirLink}
              onChange={(e) => aplicarTemplate(etapa, e.target.checked)}
              className="accent-acento"
            />
            Incluir link da prévia
          </label>
        )}
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {ETAPAS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => aplicarTemplate(item.id, incluirLink)}
            className={`rounded-[8px] border px-2.5 py-1 text-[12px] font-medium transition ${
              etapa === item.id
                ? "border-acento bg-acento text-white"
                : "border-borda bg-fundo text-tinta-2 hover:bg-superficie"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {emailContato && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] text-tinta-3">E-mail para: {emailContato}</p>
            <span
              className={`text-[11px] font-medium ${palavrasEmail > 75 ? "text-amber-600" : "text-tinta-3"}`}
            >
              {palavrasEmail} palavras{palavrasEmail > 75 ? " (acima de 75)" : ""}
            </span>
          </div>
          <input
            value={assunto}
            onChange={(e) => setAssunto(e.target.value)}
            placeholder={en ? "Email subject" : "Assunto do e-mail"}
            className="w-full rounded-[8px] border border-borda bg-fundo px-3 py-1.5 text-[13px]"
          />
          <textarea
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            rows={5}
            className="w-full rounded-[8px] border border-borda bg-fundo px-3 py-1.5 text-[13px]"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={abrirNoGmail}
              className="rounded-[8px] bg-acento px-3.5 py-1.5 text-[13px] font-semibold text-white"
            >
              Abrir no Gmail
            </button>
            <button
              type="button"
              onClick={copiarRascunho}
              className="rounded-[8px] border border-borda bg-fundo px-3.5 py-1.5 text-[13px] font-medium hover:bg-superficie"
            >
              Copiar assunto + texto
            </button>
          </div>
        </div>
      )}

      {igHandle && (
        <div className={emailContato ? "mt-4 border-t border-borda pt-3 space-y-2" : "space-y-2"}>
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] text-tinta-3">IG DM para: @{igHandle}</p>
            <span
              className={`text-[11px] font-medium ${palavrasDm > 45 ? "text-amber-600" : "text-tinta-3"}`}
            >
              {palavrasDm} palavras{palavrasDm > 45 ? " (acima de 45)" : ""}
            </span>
          </div>
          <textarea
            value={dmTexto}
            onChange={(e) => setDmTexto(e.target.value)}
            rows={3}
            className="w-full rounded-[8px] border border-borda bg-fundo px-3 py-1.5 text-[13px]"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copiarDmEAbrirIg}
              className="rounded-[8px] border border-borda bg-fundo px-3 py-1.5 text-[13px] font-medium hover:bg-superficie"
            >
              Copiar DM + abrir @{igHandle}
            </button>
            <button
              type="button"
              onClick={copiarDm}
              className="rounded-[8px] border border-borda bg-fundo px-3 py-1.5 text-[13px] font-medium hover:bg-superficie"
            >
              Só copiar DM
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-borda pt-3">
        <span className="text-[12px] text-tinta-3">Já enviou este toque?</span>
        <button
          type="button"
          disabled={registrando}
          onClick={() =>
            iniciarRegistro(async () => {
              const canal = emailContato ? "email" : "ig";
              const res = await registrarToqueCadencia(negocioId, etapa, canal);
              setStatus(res?.ok ? res.mensagem ?? "Toque registrado." : res?.mensagem ?? "Erro ao registrar.");
            })
          }
          className="rounded-[8px] border border-borda bg-fundo px-3 py-1.5 text-[12px] font-semibold hover:bg-superficie disabled:opacity-50"
        >
          {registrando ? "Registrando…" : "Registrar envio deste toque"}
        </button>
      </div>

      {status && <p className="mt-2 text-[12px] text-tinta-2">{status}</p>}
    </section>
  );
}
