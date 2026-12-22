/**
 * Lógica compartilhada de cadência de follow-up (Toque 1, D+3, D+7, D+14).
 * Sem "server-only": usada tanto em Server Components quanto em Client Components.
 */

export type PassoCadencia = "touch1" | "followup1" | "followup2" | "breakup";
export type StatusPasso = "feito" | "atrasado" | "hoje" | "agendado" | "encerrado";

export type DefPasso = {
  passo: PassoCadencia;
  rotulo: string;
  curto: string;
  dias: number;
};

export const PASSOS_CADENCIA: DefPasso[] = [
  { passo: "touch1", rotulo: "Toque 1", curto: "D+0", dias: 0 },
  { passo: "followup1", rotulo: "D+3 Bump", curto: "D+3", dias: 3 },
  { passo: "followup2", rotulo: "D+7 Valor", curto: "D+7", dias: 7 },
  { passo: "breakup", rotulo: "D+14 Saída", curto: "D+14", dias: 14 },
];

export const ROTULO_PASSO: Record<PassoCadencia, string> = {
  touch1: "Toque 1",
  followup1: "D+3 Bump",
  followup2: "D+7 Valor",
  breakup: "D+14 Saída",
};

export function tagCadencia(passo: PassoCadencia) {
  return `[Cadência:${passo}]`;
}

export function chaveDia(d: Date): string {
  const ano = d.getFullYear();
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

export function formatarDataCurta(d: Date): string {
  const dia = String(d.getDate()).padStart(2, "0");
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  return `${dia}/${mes}`;
}

export function formatarDiaSemana(d: Date): string {
  return d.toLocaleDateString("pt-BR", { weekday: "short" }).replace(/\.$/, "");
}

function inicioDoDia(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function somarDias(d: Date, dias: number): Date {
  const base = inicioDoDia(d);
  base.setDate(base.getDate() + dias);
  return base;
}

export function diasAte(alvo: Date, ref = new Date()): number {
  const a = inicioDoDia(alvo).getTime();
  const r = inicioDoDia(ref).getTime();
  return Math.round((a - r) / 86_400_000);
}

export type EventoMinimo = {
  tipo: string;
  texto: string;
  criadoEm: Date | string;
};

export function passosFeitos(eventos: EventoMinimo[], contatadoEm?: Date | string | null): Set<PassoCadencia> {
  const feitos = new Set<PassoCadencia>();
  if (contatadoEm) feitos.add("touch1");
  const re = /\[Cadência:(touch1|followup1|followup2|breakup)\]/i;
  for (const e of eventos) {
    if (e.tipo !== "MENSAGEM_ENVIADA") continue;
    const m = e.texto.match(re);
    if (m) feitos.add(m[1].toLowerCase() as PassoCadencia);
  }
  return feitos;
}

export type ItemCadencia = DefPasso & {
  data: Date;
  chave: string;
  status: StatusPasso;
};

export type LeadParaCadencia = {
  id: string;
  nome: string;
  etapa: string;
  idioma: string;
  contatadoEm: Date | string | null;
  etapaEm: Date | string | null;
  emailContato?: string | null;
  instagram?: string | null;
  eventos: EventoMinimo[];
};

export type CadenciaLead = {
  inicio: Date | null;
  encerrado: boolean;
  itens: ItemCadencia[];
  proximoPasso: ItemCadencia | null;
};

const ETAPAS_ENCERRADAS = new Set(["RESPONDEU", "FECHADO", "DESCARTADO"]);

export function calcularCadenciaLead(lead: LeadParaCadencia, referencia = new Date()): CadenciaLead {
  const encerrado = ETAPAS_ENCERRADAS.has(lead.etapa);
  const rawInicio = lead.contatadoEm ?? (lead.etapa === "CONTATADO" ? lead.etapaEm : null);
  if (!rawInicio) {
    return { inicio: null, encerrado, itens: [], proximoPasso: null };
  }
  const inicio = typeof rawInicio === "string" ? new Date(rawInicio) : rawInicio;
  const feitos = passosFeitos(lead.eventos, lead.contatadoEm);
  const hojeChave = chaveDia(referencia);

  const itens: ItemCadencia[] = PASSOS_CADENCIA.map((p) => {
    const data = somarDias(inicio, p.dias);
    const chave = chaveDia(data);
    let status: StatusPasso;
    if (feitos.has(p.passo)) {
      status = "feito";
    } else if (encerrado) {
      status = "encerrado";
    } else if (chave < hojeChave) {
      status = "atrasado";
    } else if (chave === hojeChave) {
      status = "hoje";
    } else {
      status = "agendado";
    }
    return { ...p, data, chave, status };
  });

  const proximoPasso =
    encerrado
      ? null
      : (itens.find((i) => i.passo !== "touch1" && i.status !== "feito" && i.status !== "encerrado") ?? null);

  return { inicio, encerrado, itens, proximoPasso };
}
