---
name: 01-prospeccao-fria
description: Abordagem Cavalo de Troia (sem preço) para marcas DTC no WhatsApp (BR) e Cold Email / IG DM (Gringa), com cadência de follow-ups, entregabilidade e regras de personalização.
---

# 01. Prospecção Fria — Cavalo de Troia

## Regra de ouro
- **Nunca** venda "vídeo de IA" ou "UGC barato". Venda **testes criativos rápidos (3 hooks por ângulo) para descobrir o anúncio vencedor e baixar CPA, sem envio de produto nem custo de estúdio**.
- **Nunca** mande preço, proposta ou link de pagamento na primeira mensagem.
- **1 fato real por abertura:** use apenas **1 gatilho verificável** da pesquisa (`02-pesquisa-de-lead`) — ex.: número de anúncios ativos na Meta Ad Library, ângulo repetido ou formato dominante. Não liste tudo que viu.
- **CTA de baixíssima fricção:** peça permissão para enviar **1 vídeo-teste de 25s** ou a prévia — nunca peça "15 minutos na agenda" no 1º toque.

## Entregabilidade (Cold Email Gringa)
- **Texto puro primeiro:** sem HTML pesado, sem banner, sem negrito exagerado e sem assinatura cheia de links.
- **0 ou 1 link no Toque 1:** quando a reputação do domínio estiver nova/fria, prefira a versão **sem link (permissão primeiro)** para maximizar entrada na caixa principal; use a versão **com link da prévia** apenas em domínios aquecidos ou IG DM.
- **Assunto curto e humano (3–6 palavras):** sentence-case ou minúsculas, sem exclamação, sem palavras-gatilho de spam (`FREE`, `ROI`, `guarantee`, `AI`, `$$$`, `limited time`).
  - Bons exemplos: `3 hook ideas for {Brand}` · `Quick creative idea — {Product}` · `{Brand} Meta ad hooks`
- **Teto de tamanho:** ≤ 75 palavras no Cold Email Toque 1; ≤ 45 palavras na IG DM; ≤ 40 palavras no WhatsApp BR.
- **Espaçamento e teto diário:** respeitar as travas de `src/lib/cold-email.ts` (horário comercial, limite diário e intervalo mínimo entre 1ªs abordagens).

## Templates — Toque 1 (Abertura)

### BR (WhatsApp)
- **Com link da prévia:**
  > Oi, time da [Marca]! Vi os anúncios ativos de vocês na Meta Ad Library e escrevi 3 aberturas (3s) pro [Produto] focadas em retenção: [Link da Prévia]. Posso mandar 1 vídeo-teste de 25s sem compromisso?
- **Sem link (permissão primeiro):**
  > Oi, time da [Marca]! Vi os anúncios ativos de vocês na Meta Ad Library e montei 3 aberturas (3s) pro [Produto] focadas em segurar o scroll. Querem que eu mande a prévia aqui?

### Gringa (Cold Email)
- **Com link da prévia:**
  - *Subject:* `3 hook ideas for [Brand]`
  > Hi [Brand] team,
  >
  > Spotted your active Meta ads for [Product] — [1 specific observation]. I wrote 3 fresh 3-second hook variations built to lift thumbstop rate: [Preview Link]
  >
  > Want me to send over a 25s test ad sample?
- **Sem link (permissão primeiro — melhor entregabilidade):**
  - *Subject:* `Quick creative idea for [Product]`
  > Hi [Brand] team,
  >
  > Spotted your active Meta ads for [Product] and noticed [1 specific observation]. I put together 3 fresh 3-second hook variations built to lift thumbstop rate.
  >
  > Mind if I drop the quick preview link here?

### Gringa (IG DM)
> Hey [Brand] team! Spotted your Meta ads and wrote 3 fresh 3s hooks for [Product]. Quick preview: [Preview Link] — want me to send a 25s test ad sample?

## Cadência de Follow-up (sem ser chato)
Envie **sempre no mesmo thread** (Cold Email) ou na mesma conversa (WhatsApp / IG DM). Pare imediatamente se responderem.

1. **D+3 — Bump curto (1–2 linhas):**
   - **EN:** `Quick bump on this — happy to drop the 25s sample for [Product] if you're testing fresh hooks this month.`
   - **PT-BR:** `Só subindo essa mensagem — se vocês estiverem testando criativos novos pro [Produto] esse mês, posso mandar o vídeo-teste de 25s.`
2. **D+7 — Valor real (1 hook pronto no texto):**
   - **EN:** `Quick thought for your [Product] ads — we've seen stronger thumbstop when the first 3s open on a direct buyer objection instead of a product shot. Still happy to share the 3 hook variations if useful.`
   - **PT-BR:** `Uma ideia rápida pros anúncios do [Produto]: abrir os primeiros 3s com uma objeção real do comprador costuma segurar melhor o scroll do que mostrar o frasco logo de cara. Se quiser, mando as 3 variações.`
3. **D+14 — Encerramento elegante (breakup):**
   - **EN:** `Looks like creative testing isn't a priority right now — totally fair. I'll close the loop on my end, and feel free to reach out whenever you want fresh hook batches.`
   - **PT-BR:** `Imagino que testar novos criativos não seja prioridade agora — sem problema! Vou encerrar por aqui, mas se quiser rodar um lote de hooks mais pra frente é só chamar.`

## Checklist Rápido Antes de Enviar
- [ ] Tem **1 fato real** (não inventado) da Meta Ad Library / site / IG?
- [ ] Está **sem preço**, sem "vídeo de IA" e sem jargão de agência?
- [ ] Passa no teto de palavras (≤ 75 Email / ≤ 45 DM / ≤ 40 WhatsApp)?
- [ ] Link da prévia abre rápido no celular (sem 404 e sem texto em idioma trocado)?
- [ ] Lead não está em Anti-ICP (`02-pesquisa-de-lead`) nem na lista negra?
