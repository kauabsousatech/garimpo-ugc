---
name: criar-modelo
description: Cria ou refina landing pages e modelos de prévia HTML autocontidos para o Garimpo (modelos-prontos, modelos-extras, modelos-completos e modelos-editorial) integrando o contrato técnico local, a metodologia unslop (direção em 5 linhas + 9 passes) e a matriz dos 5 nichos prioritários, com verificação visual real em 390px e 1440px.
---

# Criar e Refinar Modelos de Prévia (Garimpo)

Skill exclusiva para **agentes de código** criarem e refinarem prévias HTML em `src/lib/modelos-prontos.ts`, `src/lib/modelos-extras.ts`, `src/lib/modelos-completos.ts` e `src/lib/modelos-editorial.ts` (com registro em `src/lib/semente.ts`).

## Referências sob demanda
- `.agents/referencias-design/INDEX.md` — escolha **1 único `<slug>`** adequado ao nicho (priorizando o mapa dos 5 nichos) e leia apenas `<slug>.md`.
- `references/pilares-design-e-motion.md` — matriz dos **5 nichos prioritários**, regras de craft alinhadas ao `unslop`, motion limpo e checklist mobile/WCAG AA.
- `../unslop/SKILL.md`, `../unslop/references/signs.md` e `../unslop/references/tokens.md` — auditoria anti-slop, direção em 5 linhas e ordem dos 9 passes.
- `~/chicote` (`C:\Users\kaka0\chicote\scripts\`) — ferramentas CLI de medição e ativos (`medidas.mjs`, `pexels.mjs`, `chicotada.mjs`). **Hierarquia:** `unslop` + `criar-modelo` mandam no design e craft; `~/chicote` entra apenas como ferramental CLI de medição de público/título, busca de ativos e gate técnico/visual em 360px/4G ruim.

## 1. Contrato técnico obrigatório
- **HTML autocontido:** `<!DOCTYPE html>`, `<style>` inline, `<script>` mínimo opcional, zero CDN obrigatória.
- **Variáveis (`src/lib/modelos.ts`):** `{{nome}}`, `{{cidade}}`, `{{categoria}}`, `{{endereco}}`, `{{telefone}}`, `{{whatsapp_link}}`, `{{tel_link}}`, `{{nota}}`, `{{nota_numero}}`, `{{avaliacoes}}`, `{{maps_link}}`, `{{instagram}}`, `{{instagram_link}}`, `{{facebook}}`, `{{facebook_link}}`, `{{iniciais}}`, `{{ano}}`. Ocultar redes sociais com `href=""` via CSS; nunca deixar nome fictício fixo no HTML.
- **Fontes locais (`public/modelos/`):** `/modelos/editorial/instrument-serif.woff2` (+ `-italico`), `/modelos/editorial/inter-tight.woff2`, `/modelos/clinica/jakarta.woff2`, `/modelos/bento/bricolage.woff2`.
- **Conversão local:** CTA principal para `{{whatsapp_link}}` (acima da dobra + barra fixa no mobile com `env(safe-area-inset-bottom)`) + links `{{maps_link}}` e `{{tel_link}}`.

## 2. Fluxo obrigatório

### Modo A — Criar modelo novo (5 passos)
1. **Direção em 5 linhas (`unslop`) + 1 `<slug>` + medição (`medidas.mjs`):** definir *Produto*, *Caráter* (proibidas palavras genéricas como "clean/moderno/minimal/premium"), *Mundo* (materiais/atmosfera), *Momentos* (1–2 focos ricos) e *Detalhe-assinatura*. Escolher **1 `<slug>`** em `.agents/referencias-design/INDEX.md` e ler somente `<slug>.md`. Se houver Figma, ler antes. Rodar `node C:\Users\kaka0\chicote\scripts\medidas.mjs --publico <publico> --titulo "<titulo>"` para calibrar proporções e limites de leitura do público-alvo.
2. **Ativos (`pexels.mjs`):** buscar/preparar imagens e texturas coerentes (ex.: via `node C:\Users\kaka0\chicote\scripts\pexels.mjs ...`) em `.webp` dentro de `public/modelos/<slug>/` (`fetchpriority="high"` no hero, `loading="lazy"` abaixo da dobra).
3. **Implementação na ordem de craft do `unslop`:**
   `Spacing (grid 4px) → Color (1 rampa neutra + 1 acento) → Icons (SVG 1.5 stroke, zero emoji) → Copy (pt-BR direta, sem exclamação/hype) → Type (pesos 400–600, sentence case, tabular-nums) → Layout → Details (raios aninhados) → Visuals → Motion (sem loops decorativos)`.
   Usar `{{variaveis}}` válidas, objeto `exemplo` realista em pt-BR e registrar em `semente.ts`.
4. **Autoauditoria (`../unslop/references/signs.md`) + Template Check:** verificar se trocar o nome da empresa por outro nicho faria a página continuar servindo; se sim, reforçar copy, visual e detalhe-assinatura.
5. **Gate técnico e visual (antes de fechar):**
   - Rodar `npx tsc --noEmit`.
   - Verificar que nenhuma `{{variavel}}` crua vazou e nenhuma CDN externa foi usada.
   - Capturar screenshots reais em **mobile (`390px`)** e **desktop (`1440px`)** (ex.: `/ver-modelo/[id]`), checando dobra inicial, nomes brasileiros longos, contraste AA, barra fixa de WhatsApp e zero overflow horizontal.
   - Rodar `node C:\Users\kaka0\chicote\scripts\chicotada.mjs` para validar o Gate técnico/visual em **360px / 4G ruim** (peso, carregamento, overflow e legibilidade sob restrição extrema).
   - Submeter os screenshots + `<slug>` de referência para revisão visual.

### Modo B — Refinar modelo existente
1. Rodar o fluxo da skill `../unslop/SKILL.md`: **Audit** (`signs.md`) → decidir **Heavy / Light / No slop** → **Direction** → **9 Passes**.
2. Respeitar integralmente a seção `## Garimpo Overrides (HTML Templates)` do `unslop/SKILL.md` e o contrato técnico acima.
3. Fechar com o **Gate técnico e visual** (passo 5 do Modo A).
