import { z } from "zod";

import { corpo, ok, rota } from "@/lib/api";
import { verificarPresencaWeb } from "@/lib/verificar-site";

export const dynamic = "force-dynamic";

const schema = z.object({
  nome: z.string().trim().min(1).max(200),
  telefone: z.string().trim().max(60).nullish(),
  cidade: z.string().trim().max(120).nullish(),
  endereco: z.string().trim().max(300).nullish(),
  site: z.string().trim().max(400).nullish(),
});

export const POST = rota(async (req) => {
  const dados = await corpo(req, schema);
  const resultado = await verificarPresencaWeb({
    nome: dados.nome,
    telefone: dados.telefone ?? null,
    whatsapp: dados.telefone ?? null,
    cidade: dados.cidade ?? null,
    endereco: dados.endereco ?? null,
    site: dados.site ?? null,
  });
  return ok({ resultado });
});
