import "server-only";

import { configConversa, salvarConversa } from "@/lib/config";
import { EnvioBloqueado, enviosDeHoje } from "@/lib/conversa";
import { db } from "@/lib/db";
import { enviarColdEmail } from "@/lib/email";
import { checarTexto } from "@/lib/lista-negra";
import { avancarEtapa, registrarEvento, type Autor } from "@/lib/negocios";
import { dentroDoHorario, lerTravas } from "@/lib/travas";

export async function enviarEmailProspeccao(
  negocioId: string,
  assunto: string,
  texto: string,
  autor: Autor,
  opcoes: { manual?: boolean; ignorarListaNegra?: boolean; replyTo?: string } = {},
) {
  const manual = !!opcoes.manual;
  const [c, t, n] = await Promise.all([
    configConversa(),
    lerTravas(),
    db.negocio.findUnique({
      where: { id: negocioId },
      select: {
        id: true,
        emailContato: true,
        conversaPausada: true,
        etapa: true,
        _count: { select: { eventos: { where: { tipo: "MENSAGEM_ENVIADA" } } } },
      },
    }),
  ]);

  if (!n) throw new EnvioBloqueado("nao_encontrado", "Negócio não encontrado.");
  const primeira = n._count.eventos === 0;

  if (c.pausado && !manual) throw new EnvioBloqueado("pausado", "A prospecção automática está pausada. Ligue em Conversas → Travas.");
  if (n.conversaPausada) throw new EnvioBloqueado("conversa_parada", "A conversa com esta marca está parada.");
  if (n.etapa === "DESCARTADO") throw new EnvioBloqueado("descartado", "Marca descartada.");
  if (!n.emailContato) throw new EnvioBloqueado("sem_provedor", "Esta marca não tem e-mail de contato cadastrado.");
  if (!manual && !dentroDoHorario(t.horario)) {
    throw new EnvioBloqueado("fora_do_horario", `Fora do horário de envio (${t.horario.inicio} às ${t.horario.fim}).`);
  }
  if (!manual && t.limiteDia.ligado && (await enviosDeHoje()) >= c.limiteDia) {
    throw new EnvioBloqueado("limite_diario", `Limite de ${c.limiteDia} envios por dia atingido.`);
  }
  if (primeira && !manual && t.espacamento.ligado && c.proximoEnvioEm && new Date(c.proximoEnvioEm) > new Date()) {
    throw new EnvioBloqueado("espacamento", "Espaçamento entre primeiras abordagens: aguarde.", { liberaEm: c.proximoEnvioEm });
  }

  if (!opcoes.ignorarListaNegra) {
    const lista = await checarTexto(`${assunto}\n${texto}`);
    if (!lista.ok) {
      throw new EnvioBloqueado(
        "lista_negra",
        `O texto tem ${lista.violacoes.length} termo(s) da lista negra: ${lista.violacoes.map((v) => `"${v.trecho}"`).join(", ")}.`,
        { violacoes: lista.violacoes },
      );
    }
  }

  await enviarColdEmail(n.emailContato, assunto, texto, { replyTo: opcoes.replyTo });

  await registrarEvento({
    negocioId: n.id,
    ...autor,
    agente: "CONVERSA",
    tipo: "MENSAGEM_ENVIADA",
    texto: `[Email] ${assunto}\n\n${texto}`,
  });

  await avancarEtapa(n.id, "CONTATADO", autor);

  if (primeira && t.espacamento.ligado) {
    const proximo = new Date(Date.now() + 180_000).toISOString();
    await salvarConversa({ proximoEnvioEm: proximo });
  }

  return { ok: true, para: n.emailContato };
}
