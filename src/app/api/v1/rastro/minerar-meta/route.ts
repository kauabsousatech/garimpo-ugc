import { z } from "zod";

import { corpo, ok, rota } from "@/lib/api";
import { buscarMarcasMetaAds } from "@/lib/meta-ad-library";

export const dynamic = "force-dynamic";
export const maxDuration = 240;

export const POST = rota(async (req) => {
  const d = await corpo(
    req,
    z.object({
      termo: z.string().trim().min(2, "Informe o termo de busca (ex.: sérum vitamina c)."),
      pais: z.enum(["BR", "US", "GB"]).default("BR"),
      idioma: z.enum(["pt", "en"]).default("pt"),
      limite: z.number().int().min(20).max(150).default(80),
    }),
  );

  const resultado = await buscarMarcasMetaAds(d);
  return ok(resultado);
});
