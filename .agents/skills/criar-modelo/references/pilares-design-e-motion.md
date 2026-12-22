# Pilares de Design, 5 Nichos, Craft (Unslop) e Motion (Garimpo)

Referência sob demanda para a skill `criar-modelo`.

## 1. Padrão LP Completa (6 a 8 seções)
Chrome silencioso e **1 ou 2 momentos ricos** que carregam a cor e a identidade do nicho (sem enfeitar todas as seções igualmente):
1. Navbar flutuante ou editorial com `{{nome}}`, âncoras e botão WhatsApp.
2. Hero acima da dobra (cena forte ou split assimétrico com foto real, prova social `{{nota}}`/`{{avaliacoes}}` e CTA claro).
3. Seção principal de serviços/protocolos em **bloco de contraste** (fundo escuro ou superfície da paleta) ou grid editorial.
4. Portfólio / mosaico fotográfico (3–5 fotos com revelação calma e hover sutil).
5. Seção "Sobre / Quem atende" ou "Como funciona" com etapas e números reais.
6. Depoimentos com 1 destaque maior + FAQ expansível (`<details>`) com cartão de suporte.
7. CTA final imersivo (cards de telefone, `{{maps_link}}` e horário) + rodapé + barra fixa de WhatsApp no mobile.
- *Versão minimalista:* criar apenas quando o usuário pedir explicitamente.

## 2. Matriz dos 5 Nichos Prioritários do Garimpo

| Nicho | Slugs (`INDEX.md`) | Mundo (materiais/atmosfera) | Momento rico | Detalhe-assinatura | Foco de conversão local |
|---|---|---|---|---|---|
| **1. Gastronomia** (Restaurante, Café & Bistrô) | `starbucks`, `squareup`, `suno` | Papel de cardápio, cerâmica, madeira quente | Foto editorial de prato/ambiente + cardápio legível no celular sem PDF | Linhas pontilhadas tipográficas com preço em `tabular-nums` | Reserva de mesa ou pedido direto no WhatsApp + horário e endereço claros |
| **2. Saúde & Nutrição** (Clínica Médica & Nutrição) | `apple`, `oura`, `anthropic` | Papel clínico, linho, luz natural | Retrato sóbrio do profissional + prova de autoridade (`{{nota}}`, `{{avaliacoes}}`) | Linha editorial clara da primeira consulta | Clareza de abordagem/especialidades para filtrar curiosos de preço + agendamento rápido |
| **3. Estética & Beleza** (Clínica de Estética) | `oura`, `ysl` | Pedra travertino, linho quente, luz difusa | Galeria de resultados/ambiente + protocolos completos | Lista de protocolos em `<details>` com duração em `tabular-nums` | Avaliação de protocolo completo no WhatsApp (fugindo da guerra de preço) |
| **4. Barbearia & Salão** | `ferrari`, `ysl` | Couro, aço escovado, espelho, madeira | Tabela de serviços/combos com duração e preço alinhados + portfólio | Bloco claro de combos e assinatura mensal | Agendamento em 2 cliques no WhatsApp para encher dias de semana |
| **5. Serviços Técnicos & Oficina** (Oficina, Elétrica, Climatização) | `bmw`, `wise` | Painel técnico, aço, concreto limpo | Checklist numerado de diagnóstico transparente + especialidades/marcas | Fluxo de orçamento em 3 passos sem jargão | Botão direto de orçamento/urgência no WhatsApp + `{{maps_link}}` + `{{tel_link}}` |

## 3. Regras de Craft e Anti-AI Slop (alinhadas ao `unslop`)
- **Espaçamento e raios:** tudo na escala de **`4px`**; raios aninhados (`inner = outer - padding`, mínimo `4px`); mesma altura e padding para itens irmãos.
- **Cor e superfície:** 1 rampa neutra tingida ao *Mundo* + 1 acento com contraste AA; chrome silencioso. Proibido gradiente de matiz em superfícies, texto com gradiente, glows, sombras coloridas ou blobs decorativos.
- **Tipografia:** pesos **`400–600`** (sem headings `700–900` pesados por padrão); *sentence case* em toda a interface (proibido eyebrow/label em `UPPERCASE` com tracking aberto); `tabular-nums` em notas, preços e durações; tracking negativo apenas em display grande (`h1`/`h2`); sem itálico para ênfase (exceto uso editorial intencional de `Instrument Serif`).
- **Ícones:** SVG de traço único (`stroke-width="1.5"`), zero emoji como ícone de UI.
- **Copy pt-BR:** direta e específica do nicho; sem pontos de exclamação (`!`), sem ponto final em títulos/botões/labels, sem hype ("revolucione", "o melhor", "incrível"), sem números inventados.
- **Layout:** sem zigue-zague repetitivo (nunca 3 blocos seguidos alternando imagem esquerda/direita); testar nomes brasileiros longos na navbar e no `h1`.
- **Template Check:** se trocar o nome da empresa por outro nicho e a página continuar servindo, a direção está genérica — reforce copy, visual e detalhe-assinatura.

## 4. Motion Limpo (alinhado ao `unslop` Passo 9)
- **Proibido:** loops decorativos (`mv-flutua`, `animate-pulse` em badges que não são status ao vivo), paralaxe decorativa, `transition-all`, molas exageradas e `hover:scale` em cards.
- **Permitido:** 1 entrada calma com `IntersectionObserver` (stagger curto `--d: 0ms, 80ms, 160ms`), transições rápidas (`150ms–220ms`) animando apenas `color`, `background-color`, `border-color`, `opacity` e `transform`.
- **Acessibilidade:** `@media (prefers-reduced-motion: reduce)` desligando animações e rolagem suave.

## 5. Checklist Mobile-First e WCAG AA
- Contraste mínimo **WCAG AA** (4.5:1 texto normal, 3:1 texto grande/botões).
- Alvos de toque ≥ **`44px`** em links, botões e `<summary>`.
- Barra inferior fixa de WhatsApp no mobile com `padding-bottom: calc(10px + env(safe-area-inset-bottom))`.
- Zero overflow horizontal (`overflow-x: clip` apenas como proteção, nunca para esconder quebra).
