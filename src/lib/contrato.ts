import { blake3Hex } from "@/lib/blake3";
import { formatarMoeda } from "@/lib/etapas";

export type ConfigContrato = {
  ativoPadrao: boolean;
  empresa: string;
  documento: string;
  whatsapp: string;
  email: string;
  cidade: string;
  prazoDias: number;
  /** Centavos. 0 = não propor mensalidade por padrão. */
  valorMensalPadrao: number;
  alteracoesMes: number;
  modelo: string;
};

export const MODELO_CONTRATO_UGC_PT = `CONTRATO DE PRESTAÇÃO DE SERVIÇOS DE CRIATIVOS UGC EM VÍDEO

CONTRATADA: {{empresa}}, CPF/CNPJ {{documento_empresa}}, WhatsApp {{whatsapp_empresa}}, e-mail {{email_empresa}}.
CONTRATANTE: {{cliente}}, CPF/CNPJ {{documento_cliente}}.

1. OBJETO E ENTREGA DOS CRIATIVOS
1.1. A CONTRATADA produzirá e entregará os criativos em vídeo UGC para {{titulo}}, com foco em testes de retenção (variações de hook nos 3 segundos iniciais) para veiculação em Meta Ads / TikTok Ads.
1.2. Prazo de entrega: até {{prazo_dias}} dias úteis (48h a 72h) após a confirmação do pagamento e envio do briefing/link do produto.
1.3. Revisões inclusas: 1 (uma) rodada de ajustes por criativo (legendas, ritmo de corte ou texto na tela) solicitada em até 7 dias após a entrega.

2. VALORES E RECORRÊNCIA
2.1. Pacote contratado: {{valor_lp}}.
2.2. Plano Mensal de Criativos (opcional): {{bloco_mensalidade}}

3. DIREITOS DE USO EM ANÚNCIOS PAGOS
3.1. Após o pagamento integral, o CONTRATANTE recebe licença perpétua e irrestrita de veiculação dos vídeos entregues em tráfego pago (Meta Ads, TikTok Ads, YouTube Shorts) e orgânico da marca.

4. ACEITE ELETRÔNICO E FORO
4.1. As partes reconhecem a validade jurídica deste contrato mediante aceite eletrônico neste link (Lei nº 14.063/2020), eleito o foro de {{cidade_empresa}}.`;

export const MODELO_CONTRATO_UGC_EN = `CREATIVE SERVICES & PAID AD USAGE RIGHTS AGREEMENT

PROVIDER: {{empresa}}, ID/Tax {{documento_empresa}}, Email {{email_empresa}}.
CLIENT: {{cliente}}, ID/Tax {{documento_cliente}}.

1. SCOPE & DELIVERABLES
1.1. PROVIDER will produce and deliver AI-assisted UGC video ad creatives for {{titulo}}, structured around 3-second hook variations for Meta Ads / TikTok Ads testing.
1.2. Turnaround time: {{prazo_dias}} business days (48–72h) from payment confirmation and product brief/URL receipt.
1.3. Revisions: 1 (one) revision round per creative (captions, pacing, on-screen text) requested within 7 days of delivery.

2. FEES & RETAINER
2.1. Package fee: {{valor_lp}}.
2.2. Monthly Creative Retainer (optional): {{bloco_mensalidade}}

3. PAID AD USAGE RIGHTS
3.1. Upon full payment, CLIENT is granted perpetual, worldwide paid and organic advertising usage rights for all delivered creatives across Meta, TikTok, and YouTube.

4. ELECTRONIC ACCEPTANCE
4.1. Both parties agree this electronic click-wrap acceptance constitutes a binding agreement.`;

export const MODELO_CONTRATO_PADRAO = MODELO_CONTRATO_UGC_PT;

export const CONTRATO_PADRAO: ConfigContrato = {
  ativoPadrao: true,
  empresa: "",
  documento: "",
  whatsapp: "+55 61 99506-3917",
  email: "kauabsousatech@gmail.com",
  cidade: "",
  prazoDias: 3,
  valorMensalPadrao: 240000,
  alteracoesMes: 1,
  modelo: MODELO_CONTRATO_PADRAO,
};

export function limparDocumento(doc: string): string {
  return doc.replace(/\D/g, "");
}

export function documentoValido(doc: string): boolean {
  const d = limparDocumento(doc);
  if (d.length !== 11 && d.length !== 14) return false;
  if (/^(\d)\1+$/.test(d)) return false;
  return true;
}

export function formatarDocumento(doc: string): string {
  const d = limparDocumento(doc);
  if (d.length === 11) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
  if (d.length === 14) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
  return doc.trim();
}

export type DadosRenderContrato = {
  config: ConfigContrato;
  titulo: string;
  valorCentavos: number;
  mensalidadeCentavos?: number | null;
  incluiMensalidade?: boolean;
  prazoDias?: number | null;
  clienteNome?: string | null;
  clienteDoc?: string | null;
  idioma?: "pt" | "en";
  moeda?: "BRL" | "USD";
};

export function renderizarContrato(d: DadosRenderContrato): string {
  const cfg = d.config;
  const moeda = d.moeda ?? (d.idioma === "en" ? "USD" : "BRL");
  const mensal = d.mensalidadeCentavos ?? 0;
  const blocoMensalidade =
    mensal > 0
      ? d.incluiMensalidade
        ? `${formatarMoeda(mensal, moeda)}/mês`
        : `${formatarMoeda(mensal, moeda)}/mês (opcional / optional)`
      : d.idioma === "en"
        ? "Not included in this order."
        : "Não incluído nesta proposta.";

  const mapa: Record<string, string> = {
    empresa: cfg.empresa || "[Nome da Contratada]",
    documento_empresa: cfg.documento ? formatarDocumento(cfg.documento) : "[CPF/CNPJ da Contratada]",
    whatsapp_empresa: cfg.whatsapp || "[WhatsApp da Contratada]",
    email_empresa: cfg.email || "[E-mail da Contratada]",
    cidade_empresa: cfg.cidade || "[Cidade/UF]",
    cliente: d.clienteNome?.trim() || (d.idioma === "en" ? "[Client Name]" : "[Nome do Contratante]"),
    documento_cliente: d.clienteDoc?.trim() ? formatarDocumento(d.clienteDoc) : (d.idioma === "en" ? "[Tax ID]" : "[CPF/CNPJ do Contratante]"),
    titulo: d.titulo,
    valor_lp: formatarMoeda(d.valorCentavos, moeda),
    valor_mensal: mensal > 0 ? `${formatarMoeda(mensal, moeda)}/mês` : "—",
    bloco_mensalidade: blocoMensalidade,
    prazo_dias: String(d.prazoDias || cfg.prazoDias || 3),
    alteracoes_mes: String(cfg.alteracoesMes || 1),
  };

  const base = d.idioma === "en" ? MODELO_CONTRATO_UGC_EN : (cfg.modelo?.trim() || MODELO_CONTRATO_PADRAO);
  return base.replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (_, k: string) => mapa[k.toLowerCase()] ?? `{{${k}}}`);
}

export function hashContrato(texto: string, nome: string, doc: string, dataIso: string): string {
  const payload = `${texto}\n---\n${nome}\n${doc}\n${dataIso}`;
  return blake3Hex(new TextEncoder().encode(payload));
}
