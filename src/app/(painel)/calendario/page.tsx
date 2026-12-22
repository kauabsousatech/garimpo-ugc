import { CalendarioGeral, type LeadCalendario } from "@/components/calendario-geral";
import { db } from "@/lib/db";

export const metadata = { title: "Calendário" };
export const dynamic = "force-dynamic";

export default async function PaginaCalendario() {
  const leads = await db.negocio.findMany({
    where: {
      etapa: { in: ["PREVIA_PRONTA", "CONTATADO", "RESPONDEU"] },
    },
    orderBy: [{ contatadoEm: "asc" }, { atualizadoEm: "desc" }],
    select: {
      id: true,
      nome: true,
      etapa: true,
      idioma: true,
      contatadoEm: true,
      etapaEm: true,
      emailContato: true,
      instagram: true,
      eventos: {
        where: { tipo: "MENSAGEM_ENVIADA" },
        select: { tipo: true, texto: true, criadoEm: true },
        orderBy: { criadoEm: "desc" },
      },
    },
  });

  const serializados: LeadCalendario[] = leads.map((l) => ({
    ...l,
    contatadoEm: l.contatadoEm ? l.contatadoEm.toISOString() : null,
    etapaEm: l.etapaEm ? l.etapaEm.toISOString() : null,
    eventos: l.eventos.map((e) => ({
      tipo: e.tipo,
      texto: e.texto,
      criadoEm: e.criadoEm.toISOString(),
    })),
  }));

  const leadsCadencia = serializados.filter((l) => l.etapa !== "PREVIA_PRONTA" || l.contatadoEm);
  const prontosParaToque1 = serializados.filter((l) => l.etapa === "PREVIA_PRONTA" && !l.contatadoEm);

  return (
    <div className="space-y-4">
      <p className="text-[14px] text-tinta-3">
        Agenda automática de follow-ups (D+3 Bump, D+7 Valor e D+14 Saída) calculada a partir do primeiro contato de cada marca.
      </p>
      <CalendarioGeral leadsCadencia={leadsCadencia} prontosParaToque1={prontosParaToque1} />
    </div>
  );
}
