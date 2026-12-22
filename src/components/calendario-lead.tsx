"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { Calendar, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";

import { registrarToqueCadencia } from "@/acoes/operacao";
import {
  calcularCadenciaLead,
  chaveDia,
  formatarDataCurta,
  formatarDiaSemana,
  PASSOS_CADENCIA,
  somarDias,
  type EventoMinimo,
  type PassoCadencia,
  type StatusPasso,
} from "@/lib/cadencia";

type Props = {
  negocioId: string;
  nome: string;
  etapa: string;
  idioma: string;
  contatadoEm: string | null;
  etapaEm: string | null;
  emailContato?: string | null;
  instagram?: string | null;
  eventos: EventoMinimo[];
};

const DIAS_SEM = ["D", "S", "T", "Q", "Q", "S", "S"];

function corStatusBadge(status: StatusPasso) {
  if (status === "feito") return "bg-ok-suave text-ok border-ok/30";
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

export function CalendarioLead({
  negocioId,
  nome,
  etapa,
  idioma,
  contatadoEm,
  etapaEm,
  emailContato,
  instagram,
  eventos,
}: Props) {
  const [pendente, iniciar] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);
  const canalPadrao: "email" | "ig" | "whatsapp" = emailContato ? "email" : instagram ? "ig" : "whatsapp";

  const cadencia = useMemo(
    () =>
      calcularCadenciaLead({
        id: negocioId,
        nome,
        etapa,
        idioma,
        contatadoEm,
        etapaEm,
        emailContato,
        instagram,
        eventos,
      }),
    [negocioId, nome, etapa, idioma, contatadoEm, etapaEm, emailContato, instagram, eventos],
  );

  const dataFoco = cadencia.proximoPasso?.data ?? cadencia.inicio ?? new Date();
  const [mesRef, setMesRef] = useState(() => new Date(dataFoco.getFullYear(), dataFoco.getMonth(), 1));

  const marcosPorDia = useMemo(() => {
    const mapa = new Map<string, { curto: string; status: StatusPasso }[]>();
    for (const item of cadencia.itens) {
      const lista = mapa.get(item.chave) ?? [];
      lista.push({ curto: item.curto, status: item.status });
      mapa.set(item.chave, lista);
    }
    return mapa;
  }, [cadencia.itens]);

  const hojeChave = chaveDia(new Date());
  const primeiroDiaMes = new Date(mesRef.getFullYear(), mesRef.getMonth(), 1);
  const ultimoDiaMes = new Date(mesRef.getFullYear(), mesRef.getMonth() + 1, 0);
  const deslocamento = primeiroDiaMes.getDay();
  const totalCelulas = Math.ceil((deslocamento + ultimoDiaMes.getDate()) / 7) * 7;

  const tituloMes = mesRef.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

  function marcar(passo: PassoCadencia) {
    setMsg(null);
    iniciar(async () => {
      const res = await registrarToqueCadencia(negocioId, passo, canalPadrao);
      setMsg(res?.ok ? res.mensagem ?? "Registrado." : res?.mensagem ?? "Erro ao registrar.");
    });
  }

  return (
    <section className="caixa p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-acao" />
          <h2 className="text-[17px]">Calendário de Follow-up</h2>
        </div>
        <Link href="/calendario" className="link text-[12px] font-semibold">
          Ver agenda geral →
        </Link>
      </div>

      {/* Status do próximo contato */}
      <div className="mb-4 rounded-xl border border-linha bg-rebaixo/40 px-3.5 py-2.5 text-[13px]">
        {!cadencia.inicio ? (
          <span>Aguardando <strong>Toque 1</strong>. Ao marcar enviado hoje, o sistema agenda D+3, D+7 e D+14.</span>
        ) : cadencia.encerrado ? (
          <span className="text-tinta-2">Cadência pausada/encerrada (etapa atual: <strong>{etapa}</strong>).</span>
        ) : cadencia.proximoPasso ? (
          <span className="flex flex-wrap items-center gap-2">
            <span>
              Próximo contato: <strong>{cadencia.proximoPasso.rotulo}</strong> · {formatarDataCurta(cadencia.proximoPasso.data)}
            </span>
            <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${corStatusBadge(cadencia.proximoPasso.status)}`}>
              {rotuloStatus(cadencia.proximoPasso.status)}
            </span>
          </span>
        ) : (
          <span className="text-ok font-medium">Todos os toques da cadência foram concluídos.</span>
        )}
      </div>

      {!cadencia.inicio ? (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2 text-center text-[12px]">
            {PASSOS_CADENCIA.filter((p) => p.passo !== "touch1").map((p) => {
              const d = somarDias(new Date(), p.dias);
              return (
                <div key={p.passo} className="rounded-lg border border-linha bg-fundo px-2 py-2">
                  <span className="block font-semibold text-tinta">{p.curto}</span>
                  <span className="num text-tinta-3">{formatarDataCurta(d)}</span>
                </div>
              );
            })}
          </div>
          <button
            type="button"
            disabled={pendente}
            onClick={() => marcar("touch1")}
            className="btn btn-acao btn-sm w-full justify-center"
          >
            {pendente ? "Registrando…" : "Marcar Toque 1 enviado hoje"}
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {/* Lista de marcos */}
          <ul className="divide-y divide-linha rounded-xl border border-linha bg-fundo">
            {cadencia.itens.map((item) => (
              <li key={item.passo} className="flex items-center justify-between gap-2 px-3 py-2.5 text-[13px]">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{item.rotulo}</span>
                    <span className={`rounded-full border px-1.5 py-0.5 text-[10px] font-semibold ${corStatusBadge(item.status)}`}>
                      {rotuloStatus(item.status)}
                    </span>
                  </div>
                  <p className="num text-[12px] text-tinta-3">
                    {formatarDataCurta(item.data)} · {formatarDiaSemana(item.data)}
                  </p>
                </div>
                {item.status === "feito" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-ok" />
                ) : item.status !== "encerrado" ? (
                  <button
                    type="button"
                    disabled={pendente}
                    onClick={() => marcar(item.passo)}
                    className="btn btn-linha btn-sm shrink-0 text-[12px]"
                  >
                    Marcar feito
                  </button>
                ) : null}
              </li>
            ))}
          </ul>

          {/* Mini-calendário mensal */}
          <div className="rounded-xl border border-linha bg-fundo p-3">
            <div className="mb-2 flex items-center justify-between">
              <button
                type="button"
                aria-label="Mês anterior"
                onClick={() => setMesRef(new Date(mesRef.getFullYear(), mesRef.getMonth() - 1, 1))}
                className="rounded-md p-1 text-tinta-3 hover:bg-rebaixo hover:text-tinta"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-[13px] font-semibold capitalize">{tituloMes}</span>
              <button
                type="button"
                aria-label="Próximo mês"
                onClick={() => setMesRef(new Date(mesRef.getFullYear(), mesRef.getMonth() + 1, 1))}
                className="rounded-md p-1 text-tinta-3 hover:bg-rebaixo hover:text-tinta"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-tinta-3">
              {DIAS_SEM.map((d, i) => (
                <div key={i} className="py-1">
                  {d}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: totalCelulas }).map((_, idx) => {
                const diaNum = idx - deslocamento + 1;
                if (diaNum < 1 || diaNum > ultimoDiaMes.getDate()) {
                  return <div key={idx} className="h-9" />;
                }
                const dataCel = new Date(mesRef.getFullYear(), mesRef.getMonth(), diaNum);
                const ch = chaveDia(dataCel);
                const marcos = marcosPorDia.get(ch);
                const ehHoje = ch === hojeChave;
                return (
                  <div
                    key={ch}
                    className={`flex h-9 flex-col items-center justify-center rounded-lg border text-[11px] ${
                      marcos?.length
                        ? corStatusBadge(marcos[0].status)
                        : ehHoje
                          ? "border-acao font-semibold text-acao"
                          : "border-transparent text-tinta-2"
                    }`}
                  >
                    <span className="num leading-none">{diaNum}</span>
                    {marcos?.length ? (
                      <span className="mt-0.5 text-[9px] font-bold leading-none">{marcos[0].curto}</span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {msg && <p className="mt-3 text-[12px] text-tinta-2">{msg}</p>}
    </section>
  );
}
