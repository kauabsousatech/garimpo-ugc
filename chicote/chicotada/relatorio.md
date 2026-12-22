# Chicotada · 49.9/100 (só portões; preencha a rubrica)

`http://127.0.0.1:61380/t/garimpo-oficina` · público `geral` · aparelho `medio`

## Portões medidos: 49.9/70

| Portão | Nota | Medida |
|---|---|---|
| ✓ `cta-360` | 8/8 | a.btn "Pedir orçamento no WhatsApp" (detectado pelo texto (marque com data-cta="principal")) · topo 545px, base 595px, dobra 640px |
| ✓ `cta-desktop` | 2/2 | a.btn.g-nav-btn "Pedir orçamento" · base 77px, dobra 900px |
| ✓ `sem-rolagem-lateral` | 3/3 | nenhuma |
| ✗ `contraste` | 5.7/7 | 198/243 textos passam em 4.5:1 (texto grande: 3:1) |
| ✗ `alvos` | 3.4/4 | 24/28 alvos no celular com ≥ 44px |
| ✗ `fonte` | 1.6/4 | 25/64 blocos de leitura com ≥ 16px · 0 textos abaixo de 13px |
| ✓ `lcp` | 5/5 | LCP 0.96 s no perfil lento (360px, CPU 4×, 4G ruim) · elemento: p.lead |
| ✓ `cls` | 2/2 | CLS 0.000 |
| ✓ `peso` | 3/3 | 144 KB transferidos (orçamento 1200 KB) · JS 0 KB (orçamento 250 KB) |
| ✗ `seo` | 3.2/4 | ✓ lang="pt-BR" · ✓ title com 38 caracteres · ✓ description com 71 caracteres · ✓ 1 h1 · ✗ og:image faltando, viewport ok |
| ✓ `movimento` | 2/2 | nada infinito com prefers-reduced-motion |
| ✗ `atmosfera` | 1.3/6 | 1/6 capítulos com camada visual (gradiente, luz, textura, foto) · chapados: #servicos; #como; #avaliacoes; #duvidas |
| ✗ `visual` | 0/5 | 0 fotos/vídeos + 0 efeitos (canvas, 3D, SVG) · NADA visual na primeira tela · mínimo: 3 peças visuais, 1 na dobra |
| ✓ `tipografia` | 3/3 | h1 em "Bricolage" (carregada) · 74px a 1440 (mín. 56) · letter-spacing -0.035em (≤ −0,01) · entrelinha 0.96 (≤ 1,12) |
| ✗ `profundidade` | 0/5 | 0 elementos com sombra em camadas (mín. 3) · CTA CHAPADO: dê brilho interno, borda inferior e sombra |
| ✓ `eixo` | 4/4 | 0/0 cards e botões centralizados (ou à direita com texto à esquerda) · 0 cards · conteúdo dos cards centralizado |
| ✗ `enxuto` | 2.7/3 | 4/5 capítulos dentro do orçamento (hero ≤ 35, seção ≤ 90 palavras) · jargão: nenhum |

### Onde corrigir

**contraste**
- p.hero-kicker "Oficina mecânica · Sorocaba, SP": 4.15:1 (mín. 4.5)
- span "C": 4.15:1 (mín. 4.5)
- span "Pedir orçamento no WhatsApp": 4.15:1 (mín. 4.5)
- strong "Orçamento prévio": 3.77:1 (mín. 4.5)
- strong "Garantia real": 3.77:1 (mín. 4.5)
- strong "Atendimento ágil": 3.77:1 (mín. 4.5)
- b "1": 4.15:1 (mín. 4.5)
- b "2": 4.15:1 (mín. 4.5)
- b "3": 4.15:1 (mín. 4.5)
- span.g-stars "★★★★★": 3.33:1 (mín. 4.5)
- blockquote "“Explicaram exatamente o defeito, passar": 4.15:1 (mín. 4.5)
- i "C": 3.24:1 (mín. 4.5)

**alvos**
- a.g-brand "Auto Mecânica Precision": 181×26
- a "(15) 99144-8020": 122×20

**fonte**
- span "Nenhum reparo é feito sem sua aprovação ": 14px (texto de leitura abaixo de 16px)
- span "Peças de procedência e teste completo na": 14px (texto de leitura abaixo de 16px)
- span "Resposta rápida pelo WhatsApp em Sorocab": 14px (texto de leitura abaixo de 16px)
- p "Avaliação precisa do problema com relató": 15px (texto de leitura abaixo de 16px)
- p "Revisão periódica para evitar paradas in": 15px (texto de leitura abaixo de 16px)
- p "Execução rápida com peças de procedência": 15px (texto de leitura abaixo de 16px)
- p "Montagem dentro das normas técnicas, com": 15px (texto de leitura abaixo de 16px)
- p "Agilidade para resolver urgências do dia": 15px (texto de leitura abaixo de 16px)
- p "Transparência no prazo, no valor combina": 15px (texto de leitura abaixo de 16px)
- p "Mande uma mensagem ou foto do problema p": 15px (texto de leitura abaixo de 16px)
- p "Passamos o valor e o prazo antes de inic": 15px (texto de leitura abaixo de 16px)
- p "Tudo conferido junto com você para garan": 15px (texto de leitura abaixo de 16px)

**atmosfera**
- #servicos: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- #como: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- #avaliacoes: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- #duvidas: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- footer.g-foot "Auto Mecânica Precision · Sorocaba, SP ·": fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu

**visual**
- faltam peças visuais: baixe fotos (node scripts/pexels.mjs) ou desenhe com efeitos/ (pontos, maquete, holofote)

**enxuto**
- #servicos: 95 palavras (limite 35)

## Rubrica: pendente

Preencha `rubrica.json` (ver `referencias/10-pontuacao.md`) e rode de novo com `--rubrica`.

## Avisos (não pontuam, mas pesam na rubrica)
- sem dados estruturados JSON-LD (LocalBusiness, Product, FAQPage)
- sem link canonical
- CTA detectado pelo texto: marque o principal com data-cta="principal" para a medida ser exata

## Prints

- 360px: `360-dobra.png`, `360-inteira.png`
- 390px: `390-dobra.png`, `390-inteira.png`
- 1440px: `1440-dobra.png`, `1440-inteira.png`

**49.9/100. Continua chicoteando:** corrija primeiro o portão de maior peso que falhou.
