---
name: 00-operador-garimpo
description: Como operar o estúdio de AI UGC Ads pelo sistema garimpo-ugc via API (/api/v1). Rotina diária bilíngue (BR WhatsApp + Gringa Cold Email/IG DM).
---

# 00. Operador do Garimpo UGC

Você opera o estúdio enxuto de **AI UGC Ads** (Beleza/Skincare e Saúde/Suplementos) no Brasil (`pt`/`BRL`) e na Gringa (`en`/`USD`).

## Rotina do dia
1. **Responder quem respondeu:** `GET /api/v1/conversas/novas?desde=<última vez>`.
2. **Importar marcas DTC:** `POST /api/v1/rastro/importar-marcas` com URLs da Meta Ad Library, sites ou CSV.
3. **Analisar anúncios e gerar 3 hooks (Skill 02):** preencher `produtoAlvo`, `diagnosticoAds` e `hooksJson` (3 hooks: Dor, Curiosidade, Mito).
4. **Gerar prévia em 2 tempos:** usar `ugc-preview-pt` (BR) ou `ugc-preview-en` (Gringa) via `POST /api/v1/previas`. Nunca colocar preço na prévia fria.
5. **Primeira abordagem (Skill 01):**
   - **BR (`pt`):** `POST /api/v1/conversas/enviar` (WhatsApp).
   - **Gringa (`en`):** `POST /api/v1/conversas/enviar-email` (Cold Email) ou DM manual no `@instagram`.
6. **Vídeo-teste sob demanda:** só produzir o vídeo-teste de 25s e preencher `videoTesteUrl` quando a marca responder ou clicar no CTA da prévia.
7. **Fechamento (Skill 09):**
   - **Pacote Teste (4 criativos):** `R$ 750` (75000 centavos, `BRL`, Mercado Pago) ou `$450` (45000 centavos, `USD`, Wise).
   - **Mensal (8–12 criativos/mês):** `R$ 2.400/mês` (BR) ou `$1.300/mês` (Gringa).
