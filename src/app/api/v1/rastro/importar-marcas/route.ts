import { z } from "zod";

import { autorDe, corpo, ok, rota } from "@/lib/api";
import { importarMarcasEmLote } from "@/lib/importar-marcas";

export const dynamic = "force-dynamic";

export const POST = rota(async (req, quem) => {
  const d = await corpo(
    req,
    z.object({
      entrada: z.string().trim().min(2, "Cole ao menos uma URL, @instagram ou linha CSV."),
      nichoPadrao: z.string().trim().max(80).optional(),
      idiomaPadrao: z.enum(["auto", "pt", "en"]).optional(),
    }),
  );

  const resultado = await importarMarcasEmLote(
    d.entrada,
    { nichoPadrao: d.nichoPadrao, idiomaPadrao: d.idiomaPadrao },
    { ...autorDe(quem), agente: "RASTRO" },
  );

  return ok(resultado);
});
