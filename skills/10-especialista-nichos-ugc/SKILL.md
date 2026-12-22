---
name: 10-especialista-nichos-ugc
description: Playbook de criativos AI UGC Ads para Beleza/Skincare e Saúde/Suplementos (PT-BR e EN), incluindo arquitetura de hooks, ritmo de retenção (@robertmckeaveney), pipeline Muse e QC.
---

# 10. Especialista Nichos UGC (v2)

## Nichos prioritários
1. **Beleza / Skincare:** foco em textura, aplicação hands-only POV, rotina real sem filtro, quebra de mito (ex.: "não precisa de 5 passos").
2. **Saúde / Suplementos:** foco em rotina prática, dor/sintoma específico, prova visual (preparo/textura), sem promessas médicas proibidas.

## Formatos que convertem sem uncanny valley
1. **Hands-Only POV + Voiceover natural** (close de mãos aplicando/preparando + legenda dinâmica).
   - **Ancoragem & Encadeamento Sequencial:** criar 1 *Master Scene Still* travada com **luz doméstica comum de teto** (sem *morning window lighting* nem *golden hour* — evita look editorial artificial gerado por IA), **lente 24mm de celular com foco profundo (`deep depth of field`, sem bokeh de cinema)**, **bancada comum vivida e assimétrica** (1–2 objetos cotidianos parcialmente cortados na borda), frasco e mão com unhas curtas sem esmalte; gerar o Frame 2 editando o Frame 1, e o Frame 3 editando o Frame 2 (`Keep EVERYTHING identical`). Nunca gerar takes isolados só de texto e não usar vídeos stock do Pexels como base V2V.
   - **1 Faixa Contínua de Voz:** no Hands-Only POV, usar **1 única faixa contínua de voiceover** (nunca gerar voz separada por clipe).
   - **Física Segura de Líquido/Sérum:** nunca pedir sucção na pipeta nem gota caindo no ar; usar **gota já pousada no dorso da mão** ou **pipeta pré-carregada a ~1 cm**, especificando `clear lightweight watery serum, NOT thick oil`, 1 ação simples por clipe, câmera travada (`Locked-off static smartphone camera, no zoom`, 4–5s).
2. **Híbrido Vencedor (`1-3-2-4`):**
   - **A-roll (`A01`, `A02`, `A03`):** First Frames editados diretamente de `master.jpeg` + foto do produto, **travando qual mão segura o frasco** em todos os takes e com **comportamento humano** (quebra natural de olhar para o produto/mão, piscadas irregulares, sem sorriso congelado); `A02` carrega a narração contínua para `A02 + B01` na mesma voz nativa com **teto de 20–23 palavras no total**.
   - **B-roll / Textura (`B01`):** **100% silencioso** (`No speech, no music, subtle natural room ambience`), com First Frame editado diretamente da cena aprovada de `A01/A02` + `master.jpeg` + produto para travar luz, ambiente, tom de pele e unhas.
3. **"Graphic Yap" / Documental ("Value First, Product Second") — Referência @robertmckeaveney:**
   - Abrir com **narrativa documental / bastidores** (*"testei por 10 dias..."*, *"por que a maioria erra nisso..."*) em vez de hard-sell de catálogo.
   - Combinar **talking head híbrido + overlays gráficos/B-roll contextual** (prints, comparações, close de produto), entregando valor nos primeiros segundos antes de apresentar o produto.
4. **Variação de 3 Hooks de 3s** (Dor, Curiosidade, Mito) sobre o mesmo corpo de vídeo.
5. **Vitrine Comercial ("Estalo de dedo"):** vídeo curto mostrando 1 gravação base virando 2–3 personas diferentes no estalo de dedo para fechar marcas DTC.

## Engenharia de Hooks, Ritmo & Retenção (0–3s até o fim)
- **Comece mid-action (0–3s):** proibido *"oi gente"* / *"hey guys"* / introdução lenta. Abra já no meio da ação com **pattern interrupt visual ou auditivo**, **texto nativo na tela** nos primeiros 1–2s e um **open loop concreto com stakes** (motivo real para assistir até o desfecho).
- **Mudança visual a cada 1–2 segundos:** alternar jump cuts, micro-reframe/zoom sutil, B-roll contextual, overlay gráfico ou legenda palavra-por-palavra dinâmica para evitar queda no gráfico de retenção.
- **Estética nativa de celular:** handheld leve/imperfeito (sem cara de estúdio, sem reflexo de ring light), cenários cotidianos reais (quarto, escritório, bancada, carro). *Nota para IA:* em cenas *Hands-Only POV*, manter luz doméstica comum de teto para evitar o bokeh/golden hour artificial; em cenas de *talking head/documental*, preferir luz real do ambiente sem cara de comercial.
- **Diagnóstico por retenção:** queda brusca nos 0–3s = falha de hook/frame inicial; queda no meio = corte lento ou falta de estímulo visual/B-roll.

## Regras de Roteiro, Acabamento & QC
- **Roteiro "Áudio de WhatsApp" & Direção Vocal Expressiva:** ~**3 palavras por segundo** (30s ≈ 90 palavras); usar fala falada com contrações, interjeições (*"olha só"*, *"sério"*, *"okay, look"*, *"like"*) e pontuação prosódica (`...`, `—`) — nunca texto formal de catálogo nem pedir *"calm"* (que gera voz monótona). Direcionar prosódia viva (*WhatsApp voice note to a friend, lively conversational inflection, clear pitch variation, slight natural inhale*). Todo hook (`A01`) deve passar no **teste de 1 fôlego** (≤ 12–15 palavras, lido em voz alta sem faltar ar, conforme checklist da `02-pesquisa-de-lead`).
- **Áudio limpo sem trilha genérica:** voz conversacional de quem está "no campo" + *room tone* contínuo e sutil; evitar música pop corporativa de anúncio.
- **Acabamento "Gravado no Celular" & Degradação (`PADRAO-IMAGEM-NATURAL.md`):** cortar 0,5s das pontas, exportar em **30 fps (`1080×1920`)**, aplicar degradação `ffmpeg` (`lenscorrection` sutil 24mm + `540x960` blur/noise/eq com `brightness=0.00` em cenas claras + `720x1280` CRF 26 + **áudio de celular com EQ + room tone contínuo + micro-reverb curto** → `1080×1920` bilinear + `-map_metadata -1`), **paridade de ritmo (2.5–2.8 palavras/seg em `A02/B01`, teto 20–23 palavras)** e **ouvir no alto-falante do celular** antes de aprovar.
- **QC "Espectador Desconfiado":** revisar mãos, dentes, olhos, pele, objeto/cenário, sincronia de fala e retenção visual (1 estímulo a cada 1–2s), aplicando **1 correção mínima** por iteração.
- **Compliance:** a personagem **apresenta** (nunca depoimento falso de resultado) e sempre marcar o **rótulo de IA** na plataforma.
- **Matriz de Escala (Retainer):** **3 ganchos × 2 personagens** = 6 criativos, mudando **1 variável por vez** para isolar o vencedor.

## Pipeline Muse (`muse-mcp`) — Checklist Pré-Voo
1. Chamar `muse_status` antes de gerar qualquer ativo (confirmar `http://127.0.0.1:18610` ativo).
2. Gerar 1 *Master Scene Still* (ou editar de `master.jpeg` + foto do produto) com `muse_generate_image`.
3. Encadear First Frames sequenciais (Frame 1 → 2 → 3) preservando mão, unhas, luz, bancada e proporção do frasco.
4. Gerar todos os clipes em paralelo via `muse_generate_video_batch` (`B01` sempre silencioso).
5. Montar no ritmo de 1–2s por estímulo visual e rodar `muse_degrade_video` no MP4 final antes do QC.
