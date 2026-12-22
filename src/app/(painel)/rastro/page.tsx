import Link from "next/link";

import { ImportarMarcas } from "@/components/importar-marcas";
import { MinerarMeta } from "@/components/minerar-meta";
import { db } from "@/lib/db";

export const metadata = { title: "Importar marcas" };

export default async function Rastro() {
  const marcas = await db.negocio.count();
  return (
    <>
      <header className="mb-8 max-w-[720px]">
        <h1 className="text-[34px] leading-[1.02] sm:text-[44px]">Importar marcas DTC</h1>
        <p className="mt-3 text-[16px] text-tinta-3">
          Cole links da Meta Ad Library, sites de marcas ou linhas CSV para enriquecer contato, produto e idioma automaticamente.
          {marcas > 0 && (
            <>
              {" "}Você já tem <b className="font-semibold text-tinta">{marcas.toLocaleString("pt-BR")}</b>{" "}
              {marcas === 1 ? "marca" : "marcas"} na{" "}
              <Link href="/esteira" className="link">
                Esteira
              </Link>
              .
            </>
          )}
        </p>
      </header>
      <MinerarMeta />
      <ImportarMarcas />
    </>
  );
}
