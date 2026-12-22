import { z } from "zod";

import { autorDe, corpo, ErroApi, ok, rota } from "@/lib/api";
import { enviarEmailProspeccao } from "@/lib/cold-email";
import { EnvioBloqueado } from "@/lib/conversa";

export const dynamic = "force-dynamic";

export const POST = rota(async (req, quem) => {
  const d = await corpo(
    req,
    z.object({
      negocioId: z.string().trim().min(1),
      assunto: z.string().trim().min(2).max(160),
      texto: z.string().trim().min(5).max(5000),
      manual: z.boolean().optional(),
      ignorarListaNegra: z.boolean().optional(),
    }),
  );

  try {
    const res = await enviarEmailProspeccao(d.negocioId, d.assunto, d.texto, autorDe(quem), {
      manual: d.manual,
      ignorarListaNegra: d.ignorarListaNegra,
    });
    return ok(res);
  } catch (e) {
    if (e instanceof EnvioBloqueado) {
      throw new ErroApi(409, e.motivo, e.message, e.extra);
    }
    throw e;
  }
});
