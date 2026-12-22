"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { registrarToqueCadencia } from "@/acoes/operacao";
import {
  calcularCadenciaLead,
  chaveDia,
  diasAte,
  formatarDataCurta,
  type EventoMinimo,
  type PassoCadencia,
  type StatusPasso,
} from "@/lib/cadencia";

export type LeadCalendario = {
  id: string;
  nome: string;
  etapa: string;
  idioma: string;
  contatadoEm: string | null;
  etapaEm: string | null;
  emailContato: string | null;
  instagram: string | null;
  eventos: EventoMinimo[];
};

type ItemAgenda = {
  leadId: string;
  nome: string;
  idioma: string;
  emailContato: string | null;
  instagram: string | null;
  passo: PassoCadencia;
  curto: string;
  rotulo: string;
  data: Date;
  chave: string;
  status: StatusPasso;
};

const DIAS_SEM = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function badgeCor(status: StatusPasso) {
  if (status === "feito") return "bg-ok-suave text-ok border-ok/30 line-through opacity-75";
  if (status === "atrasado") return "bg-erro-suave text-erro border-erro/30";
  if (status === "hoje") return "bg-acao-suave text-acao border-acao/40";
  if (status === "encerrado") return "bg-rebaixo text-tinta-3 border-linha";
  return "bg-rebaixo text-tinta-2 border-linha";
}

function rotuloStatus(status: StatusPasso) {
  if (status === "feito") return "Feito";
  if (status === "atrasado") return "Atrasado";
  if (status === "hoje") return "Hoje";
  if (status === "encerrado") return "Encerrado";
  return "Agendado";
}

function ordemStatus(status: StatusPasso) {
  if (status === "atrasado") return 0;
  if (status === "hoje") return 1;
  if (status === "agendado") return 2;
  if (status === "feito") return 3;
  return 4;
}

export function CalendarioGeral({
  leadsCadencia,
  prontosParaToque1,
}: {
  leadsCadencia: LeadCalendario[];
  prontosParaToque1: LeadCalendario[];
}) {
  const [pendente, iniciar] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);
  const [mesRef, setMesRef] = useState(() => {
    const h = new Date();
    return new Date(h.getFullYear(), h.getMonth(), 1);
  });
  const [diaSelecionado, setDiaSelecionado] = useState<string | null>(null);
  const [filtroAcao, setFiltroAcao] = useState<"todos" | "followup1" | "followup2" | "breakup">("todos");
  const [filtroStatus, setFiltroStatus] = useState<"pendentes" | "atrasado" | "hoje" | "todos">("pendentes");
  const [filtroIdioma, setFiltroIdioma] = useState<"todos" | "en" | "pt">("todos");

  const hojeChave = chaveDia(new Date());

  const { todosItens, emCadencia } = useMemo(() => {
    const itens: ItemAgenda[] = [];
    let ativos = 0;
    for (const lead of leadsCadencia) {
      const cad = calcularCadenciaLead(lead);
      if (!cad.inicio) continue;
      if (lead.etapa === "CONTATADO" && cad.proximoPasso) ativos += 1;
      for (const i of cad.itens) {
        if (i.passo === "touch1") continue;
        itens.push({
          leadId: lead.id,
          nome: lead.nome,
          idioma: lead.idioma,
          emailContato: lead.emailContato,
          instagram: lead.instagram,
          passo: i.passo,
          curto: i.curto,
          rotulo: i.rotulo,
          data: i.data,
          chave: i.chave,
          status: i.status,
        });
      }
    }
    return { todosItens: itens, emCadencia: ativos };
  }, [leadsCadencia]);

  const resumo = useMemo(() => {
    let atrasados = 0;
    let hoje = 0;
    let proximos7 = 0;
    for (const i of todosItens) {
      if (i.status === "atrasado") atrasados += 1;
      else if (i.status === "hoje") hoje += 1;
      else if (i.status === "agendado") {
        const diff = diasAte(i.data);
        if (diff > 0 && diff <= 7) proximos7 += 1;
      }
    }
    return { atrasados, hoje, proximos7, emCadencia };
  }, [todosItens, emCadencia]);

  const itensFiltrados = useMemo(() => {
    return todosItens
      .filter((i) => {
        if (filtroAcao !== "todos" && i.passo !== filtroAcao) return false;
        if (filtroIdioma !== "todos" && i.idioma !== filtroIdioma) return false;
        if (diaSelecionado && i.chave !== diaSelecionado) return false;
        if (filtroStatus === "pendentes") {
          return i.status === "atrasado" || i.status === "hoje" || i.status === "agendado";
        }
        if (filtroStatus === "atrasado" || filtroStatus === "hoje") {
          return i.status === filtroStatus;
        }
        return true;
      })
      .sort((a, b) => ordemStatus(a.status) - ordemStatus(b.status) || a.chave.localeCompare(b.chave) || a.nome.localeCompare(b.nome));
  }, [todosItens, filtroAcao, filtroStatus, filtroIdioma, diaSelecionado]);

  const porDia = useMemo(() => {
    const mapa = new Map<string, ItemAgenda[]>();
    for (const i of todosItens) {
      if (filtroAcao !== "todos" && i.passo !== filtroAcao) continue;
      if (filtroIdioma !== "todos" && i.idioma !== filtroIdioma) continue;
      const lista = mapa.get(i.chave) ?? [];
      lista.push(i);
      mapa.set(i.chave, lista);
    }
    return mapa;
  }, [todosItens, filtroAcao, filtroIdioma]);

  const primeiroDiaMes = new Date(mesRef.getFullYear(), mesRef.getMonth(), 1);
  const ultimoDiaMes = new Date(mesRef.getFullYear(), mesRef.getMonth() + 1, 0);
  const deslocamento = primeiroDiaMes.getDay();
  const totalCelulas = Math.ceil((deslocamento + ultimoDiaMes.getDate()) / 7) * 7;
  const tituloMes = mesRef.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

  function marcar(leadId: string, passo: PassoCadencia, email?: string | null, ig?: string | null) {
    setMsg(null);
    const canal: "email" | "ig" | "whatsapp" = email ? "email" : ig ? "ig" : "whatsapp";
    iniciar(async () => {
      const res = await registrarToqueCadencia(leadId, passo, canal);
      setMsg(res?.ok ? res.mensagem ?? "Toque registrado." : res?.mensagem ?? "Erro ao registrar.");
    });
  }

  return (
    <div className="space-y-6">
      {/* Resumo */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="caixa px-4 py-3.5">
          <p className="text-[12px] font-medium text-tinta-3">Atrasados</p>
          <p className={`num mt-1 text-[26px] font-semibold ${resumo.atrasados ? "text-erro" : "text-tinta"}`}>{resumo.atrasados}</p>
        </div>
        <div className="caixa px-4 py-3.5">
          <p className="text-[12px] font-medium text-tinta-3">Para hoje</p>
          <p className={`num mt-1 text-[26px] font-semibold ${resumo.hoje ? "text-acao" : "text-tinta"}`}>{resumo.hoje}</p>
        </div>
        <div className="caixa px-4 py-3.5">
          <p className="text-[12px] font-medium text-tinta-3">Próximos 7 dias</p>
          <p className="num mt-1 text-[26px] font-semibold">{resumo.proximos7}</p>
        </div>
        <div className="caixa px-4 py-3.5">
          <p className="text-[12px] font-medium text-tinta-3">Em cadência ativa</p>
          <p className="num mt-1 text-[26px] font-semibold">{resumo.emCadencia}</p>
        </div>
      </div>

      {/* Filtros */}
      <div className="caixa flex flex-wrap items-center gap-3 px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[12px] text-tinta-3">Ação:</span>
          {[
            { id: "todos", label: "Todos" },
            { id: "followup1", label: "D+3" },
            { id: "followup2", label: "D+7" },
            { id: "breakup", label: "D+14" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFiltroAcao(f.id as typeof filtroAcao)}
              className={`rounded-lg border px-2.5 py-1 text-[12px] font-medium ${
                filtroAcao === f.id ? "border-acao bg-acao text-acao-texto" : "border-linha bg-fundo text-tinta-2 hover:bg-rebaixo"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[12px] text-tinta-3">Status:</span>
          {[
            { id: "pendentes", label: "Pendentes" },
            { id: "atrasado", label: "Atrasados" },
            { id: "hoje", label: "Hoje" },
            { id: "todos", label: "Todos" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFiltroStatus(f.id as typeof filtroStatus)}
              className={`rounded-lg border px-2.5 py-1 text-[12px] font-medium ${
                filtroStatus === f.id ? "border-acao bg-acao text-acao-texto" : "border-linha bg-fundo text-tinta-2 hover:bg-rebaixo"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[12px] text-tinta-3">Idioma:</span>
          {[
            { id: "todos", label: "Todos" },
            { id: "en", label: "EN" },
            { id: "pt", label: "PT" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFiltroIdioma(f.id as typeof filtroIdioma)}
              className={`rounded-lg border px-2.5 py-1 text-[12px] font-medium ${
                filtroIdioma === f.id ? "border-acao bg-acao text-acao-texto" : "border-linha bg-fundo text-tinta-2 hover:bg-rebaixo"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {diaSelecionado && (
          <button
            type="button"
            onClick={() => setDiaSelecionado(null)}
            className="ml-auto rounded-lg border border-linha bg-rebaixo px-2.5 py-1 text-[12px] font-medium hover:bg-fundo"
          >
            Limpar dia ({diaSelecionado})
          </button>
        )}
      </div>

      {msg && <p className="rounded-xl border border-ok/30 bg-ok-suave px-4 py-2 text-[13px] text-ok">{msg}</p>}

      {/* Grade mensal */}
      <section className="caixa overflow-hidden">
        <header className="flex items-center justify-between border-b border-linha px-5 py-3.5">
          <h2 className="text-[18px] font-semibold capitalize">{tituloMes}</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const h = new Date();
                setMesRef(new Date(h.getFullYear(), h.getMonth(), 1));
                setDiaSelecionado(chaveDia(h));
              }}
              className="btn btn-linha btn-sm"
            >
              Hoje
            </button>
            <button
              type="button"
              aria-label="Mês anterior"
              onClick={() => setMesRef(new Date(mesRef.getFullYear(), mesRef.getMonth() - 1, 1))}
              className="rounded-lg border border-linha p-1.5 hover:bg-rebaixo"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Próximo mês"
              onClick={() => setMesRef(new Date(mesRef.getFullYear(), mesRef.getMonth() + 1, 1))}
              className="rounded-lg border border-linha p-1.5 hover:bg-rebaixo"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </header>

        <div className="grid grid-cols-7 border-b border-linha bg-rebaixo/40 text-center text-[12px] font-semibold text-tinta-3">
          {DIAS_SEM.map((d) => (
            <div key={d} className="py-2">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 divide-x divide-y divide-linha">
          {Array.from({ length: totalCelulas }).map((_, idx) => {
            const diaNum = idx - deslocamento + 1;
            if (diaNum < 1 || diaNum > ultimoDiaMes.getDate()) {
              return <div key={idx} className="min-h-[84px] bg-rebaixo/20" />;
            }
            const dataCel = new Date(mesRef.getFullYear(), mesRef.getMonth(), diaNum);
            const ch = chaveDia(dataCel);
            const itensDia = porDia.get(ch) ?? [];
            const ehHoje = ch === hojeChave;
            const selecionado = diaSelecionado === ch;
            return (
              <button
                key={ch}
                type="button"
                onClick={() => setDiaSelecionado(selecionado ? null : ch)}
                className={`flex min-h-[84px] flex-col items-stretch p-1.5 text-left transition hover:bg-rebaixo/40 ${
                  selecionado ? "bg-acao-suave/50 ring-1 ring-inset ring-acao" : ""
                }`}
              >
                <span
                  className={`num mb-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-semibold ${
                    ehHoje ? "bg-acao text-acao-texto" : "text-tinta-2"
                  }`}
                >
                  {diaNum}
                </span>
                <div className="flex flex-col gap-1">
                  {itensDia.slice(0, 3).map((item) => (
                    <span
                      key={`${item.leadId}-${item.passo}`}
                      className={`truncate rounded border px-1 py-0.5 text-[10px] font-medium ${badgeCor(item.status)}`}
                    >
                      {item.curto} {item.nome}
                    </span>
                  ))}
                  {itensDia.length > 3 && (
                    <span className="px-1 text-[10px] font-semibold text-tinta-3">+{itensDia.length - 3} mais</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Lista acionável de follow-ups */}
      <section className="caixa overflow-hidden">
        <header className="flex items-center justify-between border-b border-linha px-5 py-3.5">
          <h2 className="text-[17px] font-semibold">
            Follow-ups {diaSelecionado ? `de ${diaSelecionado}` : `(${itensFiltrados.length})`}
          </h2>
        </header>
        {itensFiltrados.length ? (
          <ul className="divide-y divide-linha">
            {itensFiltrados.map((item) => (
              <li key={`${item.leadId}-${item.passo}`} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-[14px]">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/negocios/${item.leadId}`} className="font-semibold hover:underline">
                      {item.nome}
                    </Link>
                    <span className="rounded bg-rebaixo px-1.5 py-0.5 text-[11px] font-semibold uppercase text-tinta-2">
                      {item.idioma}
                    </span>
                    <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${badgeCor(item.status)}`}>
                      {item.rotulo} · {rotuloStatus(item.status)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-tinta-3">
                    <span className="num">{formatarDataCurta(item.data)}</span>
                    {item.emailContato ? ` · ${item.emailContato}` : ""}
                    {item.instagram ? ` · ${item.instagram}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/negocios/${item.leadId}`} className="btn btn-linha btn-sm">
                    Abrir lead
                  </Link>
                  {item.status !== "feito" && item.status !== "encerrado" && (
                    <button
                      type="button"
                      disabled={pendente}
                      onClick={() => marcar(item.leadId, item.passo, item.emailContato, item.instagram)}
                      className="btn btn-acao btn-sm"
                    >
                      Marcar feito
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-5 py-8 text-center text-[14px] text-tinta-3">
            Nenhum follow-up encontrado para os filtros atuais.
          </p>
        )}
      </section>

      {/* Prontos para Toque 1 */}
      {prontosParaToque1.length > 0 && (
        <section className="caixa overflow-hidden">
          <header className="border-b border-linha px-5 py-3.5">
            <h2 className="text-[17px] font-semibold">Prontos para Toque 1 ({prontosParaToque1.length})</h2>
            <p className="text-[12px] text-tinta-3">
              Marcas com prévia pronta que ainda não foram contatadas. Ao marcar como enviado hoje, D+3, D+7 e D+14 entram no calendário.
            </p>
          </header>
          <ul className="divide-y divide-linha">
            {prontosParaToque1.map((lead) => (
              <li key={lead.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-[14px]">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/negocios/${lead.id}`} className="font-semibold hover:underline">
                      {lead.nome}
                    </Link>
                    <span className="rounded bg-rebaixo px-1.5 py-0.5 text-[11px] font-semibold uppercase text-tinta-2">
                      {lead.idioma}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-tinta-3">
                    {lead.emailContato ?? "Sem e-mail"}
                    {lead.instagram ? ` · ${lead.instagram}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/negocios/${lead.id}`} className="btn btn-linha btn-sm">
                    Abrir lead
                  </Link>
                  <button
                    type="button"
                    disabled={pendente}
                    onClick={() => marcar(lead.id, "touch1", lead.emailContato, lead.instagram)}
                    className="btn btn-acao btn-sm"
                  >
                    Marcar Toque 1 hoje
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
