export type ModeloPronto = {
  slug: string;
  nome: string;
  resumo: string;
  html: string;
  exemplo: Record<string, string>;
};

const CSS_BASE = `
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif-italico.woff2") format("woff2");font-weight:400;font-style:italic;font-display:swap}
@font-face{font-family:"Inter Tight";src:url("/modelos/editorial/inter-tight.woff2") format("woff2");font-weight:400 600;font-display:swap}
:root{
  --bg:#f6f4ee;
  --surf:#edeae1;
  --card:#ffffff;
  --ink:#171512;
  --ink-2:#3a3630;
  --muted:#635e55;
  --line:#dcd7cc;
  --line-strong:#c9c3b6;
  --accent:#164434;
  --accent-hover:#103327;
  --accent-ink:#ffffff;
  --dark:#141311;
  --dark-card:#1c1b18;
  --dark-line:rgba(246,244,238,.12);
  --dark-muted:rgba(246,244,238,.68);
  --radius-sm:8px;
  --radius-md:12px;
  --radius-lg:16px;
}
*,*::before,*::after{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{background:var(--bg);color:var(--ink);font:400 16px/1.6 "Inter Tight",system-ui,-apple-system,sans-serif;overflow-x:clip;padding-bottom:84px;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
button,a,summary{min-height:44px}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:6px}
.num{font-variant-numeric:tabular-nums}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}

/* Navigation */
.nav{position:sticky;top:0;z-index:30;background:rgba(246,244,238,.94);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav-in{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:64px}
.brand-group{display:flex;align-items:center;gap:12px;min-width:0}
.brand{font-weight:600;font-size:15px;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:46vw;display:inline-flex;align-items:center}
.brand-sep{display:none;width:1px;height:14px;background:var(--line-strong)}
.brand-sub{display:none;font-size:13px;color:var(--muted);white-space:nowrap}
.links{display:none;gap:24px;font-size:14px;color:var(--muted)}
.links a{display:inline-flex;align-items:center;transition:color 160ms ease}
.links a:hover{color:var(--ink)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 20px;border-radius:var(--radius-sm);font-size:14px;font-weight:500;letter-spacing:-.005em;white-space:nowrap;transition:background-color 160ms ease,color 160ms ease,border-color 160ms ease,transform 160ms ease}
.btn:active{transform:translateY(1px)}
.btn-p{background:var(--accent);color:var(--accent-ink)}
.btn-p:hover{background:var(--accent-hover)}
.btn-s{background:var(--card);border:1px solid var(--line-strong);color:var(--ink)}
.btn-s:hover{border-color:var(--ink);background:var(--bg)}
.btn-nav{padding:0 16px;font-size:13px}

/* Hero */
.hero{padding:44px 0 48px}
.hero-grid{display:grid;gap:32px;align-items:end}
.eyebrow{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:var(--radius-sm);background:var(--surf);border:1px solid var(--line);font-size:13px;font-weight:500;color:var(--ink-2);margin-bottom:20px}
.dot{width:6px;height:6px;border-radius:50%;background:var(--accent);flex:none}
h1{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:clamp(38px,5.6vw,62px);line-height:1.02;letter-spacing:-.025em;max-width:15ch;color:var(--ink)}
.lead{margin-top:18px;font-size:17px;line-height:1.58;color:var(--muted);max-width:52ch}
.meta{margin-top:16px;font-size:13px;color:var(--muted);display:inline-flex;align-items:center;gap:8px}
.meta svg{flex:none;color:var(--accent)}
.acoes{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}

/* Brief Spec Card (Hero right moment) */
.brief{background:var(--card);border:1px solid var(--line);border-radius:var(--radius-lg);padding:24px;display:flex;flex-direction:column;gap:16px}
.brief-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:14px;border-bottom:1px solid var(--line);font-size:13px;color:var(--muted)}
.brief-head strong{color:var(--ink);font-weight:500}
.brief-rows{display:grid;gap:12px}
.brief-row{display:flex;align-items:baseline;justify-content:space-between;gap:16px;font-size:14px;padding-bottom:12px;border-bottom:1px solid rgba(220,215,204,.55)}
.brief-row:last-child{padding-bottom:0;border-bottom:none}
.brief-row span{color:var(--muted)}
.brief-row b{font-weight:500;color:var(--ink);text-align:right}
.brief-foot{padding-top:4px;font-size:12px;color:var(--muted)}

/* Trust strip */
.trust{padding:24px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:var(--surf)}
.trust-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 24px}
.trust-item{display:flex;flex-direction:column;gap:2px}
.trust-item b{font-size:15px;font-weight:600;color:var(--ink);letter-spacing:-.01em}
.trust-item span{font-size:13px;color:var(--muted)}

/* Section headers */
.sec{padding:56px 0;border-top:1px solid var(--line)}
.sec-no-border{border-top:none}
.sec-head{display:grid;gap:12px;margin-bottom:28px}
.sec-idx{font-size:13px;color:var(--muted);display:flex;align-items:center;gap:10px}
.sec-idx .num{color:var(--accent);font-weight:600}
.sec-h{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:clamp(30px,4vw,42px);line-height:1.06;letter-spacing:-.02em;color:var(--ink)}
.sec-p{color:var(--muted);font-size:15px;line-height:1.58;max-width:54ch}

/* Diagnosis Memo */
.diag-card{background:var(--card);border:1px solid var(--line);border-left:3px solid var(--accent);border-radius:var(--radius-md);padding:24px;display:grid;gap:14px}
.diag-label{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:13px;color:var(--muted);padding-bottom:12px;border-bottom:1px solid rgba(220,215,204,.6)}
.diag-label strong{color:var(--ink);font-weight:500}
.diag-body{font-size:17px;line-height:1.6;color:var(--ink);max-width:68ch}

/* Hooks */
.hooks{display:grid;gap:16px;grid-template-columns:1fr}
.hook{background:var(--card);border:1px solid var(--line);border-radius:var(--radius-lg);padding:24px;display:flex;flex-direction:column;justify-content:space-between;gap:20px;transition:border-color 160ms ease}
.hook:hover{border-color:var(--line-strong)}
.hook-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:12px;border-bottom:1px solid rgba(220,215,204,.6);font-size:13px}
.hook-angle{display:inline-flex;align-items:center;gap:8px;color:var(--ink-2);font-weight:500}
.hook-angle::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--accent)}
.hook-num{color:var(--muted);font-weight:500}
.hook-txt{font-family:"Instrument Serif",Georgia,serif;font-size:24px;line-height:1.22;letter-spacing:-.01em;color:var(--ink)}
.hook-foot{font-size:12px;color:var(--muted);display:flex;align-items:center;justify-content:space-between;gap:8px}

/* Screening Room (Dark 9:16 Showcase) */
.cinema{background:var(--dark);color:var(--bg);padding:64px 0}
.cinema .sec-idx{color:var(--dark-muted)}
.cinema .sec-idx .num{color:#7fb89f}
.cinema .sec-h{color:var(--bg)}
.cinema .sec-p{color:var(--dark-muted)}
.videos{display:grid;gap:20px;grid-template-columns:1fr}
.vcard{background:var(--dark-card);border:1px solid var(--dark-line);border-radius:var(--radius-lg);padding:12px;display:flex;flex-direction:column;gap:12px}
.vframe{position:relative;border-radius:var(--radius-sm);overflow:hidden;background:#0b0a09;aspect-ratio:9/16}
.vframe video{width:100%;height:100%;display:block;object-fit:cover;background:#0b0a09}
.vmeta{padding:0 4px 4px;display:flex;flex-direction:column;gap:4px}
.vmeta-top{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--dark-muted)}
.vmeta-title{font-size:14px;font-weight:500;color:var(--bg);line-height:1.35}
.cinema-note{margin-top:24px;padding-top:20px;border-top:1px solid var(--dark-line);display:flex;flex-wrap:wrap;gap:12px 28px;font-size:13px;color:var(--dark-muted)}

/* Process Steps */
.steps{display:grid;gap:16px;grid-template-columns:1fr}
.step{background:var(--card);border:1px solid var(--line);border-radius:var(--radius-lg);padding:24px;display:flex;flex-direction:column;gap:8px}
.step b{font-size:13px;font-weight:600;color:var(--accent)}
.step h3{font-size:17px;font-weight:600;color:var(--ink);letter-spacing:-.01em}
.step p{font-size:14px;line-height:1.55;color:var(--muted)}

/* FAQ */
.faq-wrap{display:grid;gap:28px}
.faq{display:grid;gap:10px}
.faq details{background:var(--card);border:1px solid var(--line);border-radius:var(--radius-md);padding:0 20px;transition:border-color 160ms ease}
.faq details[open]{border-color:var(--line-strong)}
.faq summary{display:flex;align-items:center;justify-content:space-between;gap:16px;font-size:15px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;padding:14px 0}
.faq summary::-webkit-details-marker{display:none}
.faq summary svg{flex:none;color:var(--muted);transition:transform 160ms ease,color 160ms ease}
.faq details[open] summary svg{transform:rotate(45deg);color:var(--accent)}
.faq details p{padding-bottom:18px;font-size:14px;line-height:1.58;color:var(--muted);max-width:60ch}

/* CTA Box */
.cta-box{background:var(--surf);border:1px solid var(--line-strong);border-radius:var(--radius-lg);padding:32px 24px;display:grid;gap:24px}
.cta-actions{display:flex;flex-wrap:wrap;gap:12px}

/* Footer */
.foot{padding:28px 0 40px;border-top:1px solid var(--line);font-size:13px;color:var(--muted);display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px}

/* Mobile sticky bar */
.bar{position:fixed;left:0;right:0;bottom:0;z-index:40;background:rgba(246,244,238,.96);backdrop-filter:blur(10px);border-top:1px solid var(--line);padding:10px 16px calc(10px + env(safe-area-inset-bottom))}
.bar .btn{width:100%}

[data-empty=""]{display:none!important}
[data-r]{opacity:0;transform:translateY(12px);transition:opacity .45s ease var(--d,0ms),transform .45s ease var(--d,0ms)}
[data-r].in{opacity:1;transform:none}

@media(min-width:640px){
  .trust-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
  .videos{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(min-width:860px){
  body{padding-bottom:0}
  .brand-sep,.brand-sub{display:inline-flex}
  .links{display:flex}
  .bar{display:none}
  .hero{padding:64px 0 56px}
  .hero-grid{grid-template-columns:minmax(0,1.25fr) minmax(300px,.75fr);gap:48px}
  .sec-head{grid-template-columns:minmax(0,1fr) minmax(0,.78fr);align-items:end;gap:32px}
  .hooks{grid-template-columns:repeat(3,minmax(0,1fr))}
  .videos{grid-template-columns:repeat(3,minmax(0,1fr))}
  .steps{grid-template-columns:repeat(3,minmax(0,1fr))}
  .faq-wrap{grid-template-columns:minmax(0,.42fr) minmax(0,.58fr);gap:48px;align-items:start}
  .cta-box{grid-template-columns:minmax(0,1.15fr) auto;align-items:center;padding:40px 36px}
}
@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  [data-r]{opacity:1;transform:none;transition:none}
  .btn,.faq summary svg,.hook,.links a{transition:none}
}
`;

const JS_REVEAL = `<script>(()=>{const io=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;e.target.classList.add("in");io.unobserve(e.target)}},{threshold:.06});document.querySelectorAll("[data-r]").forEach(el=>io.observe(el))})()</script>`;

const ICON_PLUS = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
const ICON_MAIL = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`;
const ICON_EYE = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>`;

export const MODELOS_UGC: ModeloPronto[] = [
  {
    slug: "ugc-preview-pt",
    nome: "Prévia de Testes Criativos UGC · PT-BR",
    resumo: "Padrão editorial de estúdio: diagnóstico de anúncios, 3 hooks de 3s, sala de exibição 9:16, sinais de confiança e FAQ.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} · Diagnóstico e 3 Hooks Criativos</title>
<style>${CSS_BASE}</style>
</head>
<body>
<nav class="nav" aria-label="Navegação">
  <div class="wrap nav-in">
    <div class="brand-group">
      <a class="brand" href="#topo">{{nome}}</a>
      <span class="brand-sep" aria-hidden="true"></span>
      <span class="brand-sub">Estudo criativo</span>
    </div>
    <div class="links">
      <a href="#diagnostico">Diagnóstico</a>
      <a href="#hooks">Hooks</a>
      <a href="#portfolio">Vídeos</a>
      <a href="#duvidas">Dúvidas</a>
    </div>
    <a class="btn btn-p btn-nav" href="https://wa.me/5561995063917?text=Oi!%20Vi%20a%20pr%C3%A9via%20da%20{{nome}}%20e%20quero%20ver%20o%20v%C3%ADdeo-teste%20de%2025s." target="_blank" rel="noopener">Pedir vídeo-teste</a>
  </div>
</nav>

<header class="hero" id="topo">
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow"><span class="dot" aria-hidden="true"></span>{{categoria}} · {{produto_alvo}}</span>
      <h1>3 aberturas de 3 segundos para escalar os anúncios da {{nome}}</h1>
      <p class="lead">Estudo criativo focado em retenção inicial e demonstração real de textura, produzido a partir da página oficial do produto — sem envio físico nem custo de estúdio.</p>
      <p class="meta num" data-empty="{{qtd_anuncios}}">${ICON_EYE}<span>Baseado em {{qtd_anuncios}} anúncios ativos na Biblioteca da Meta</span></p>
      <div class="acoes">
        <a class="btn btn-p" href="https://wa.me/5561995063917?text=Oi!%20Vi%20a%20pr%C3%A9via%20da%20{{nome}}%20e%20quero%20ver%20o%20v%C3%ADdeo-teste%20de%2025s." target="_blank" rel="noopener">Solicitar vídeo-teste de 25s</a>
        <a class="btn btn-s" href="#portfolio">Assistir referências 9:16</a>
      </div>
    </div>

    <aside class="brief" aria-label="Ficha do estudo">
      <div class="brief-head">
        <span>Ficha de produção</span>
        <strong class="num">9:16 · 1080×1920</strong>
      </div>
      <div class="brief-rows">
        <div class="brief-row"><span>Produto-alvo</span><b>{{produto_alvo}}</b></div>
        <div class="brief-row"><span>Prazo de entrega</span><b class="num">48h a 72h úteis</b></div>
        <div class="brief-row"><span>Logística</span><b>Zero envio físico</b></div>
        <div class="brief-row"><span>Direitos de uso</span><b>Perpétuos em ads</b></div>
      </div>
      <p class="brief-foot">Entregue legendado e pronto para Meta Ads e TikTok Ads</p>
    </aside>
  </div>
</header>

<div class="trust" aria-label="Padrões de entrega">
  <div class="wrap trust-grid">
    <div class="trust-item"><b class="num">48h–72h</b><span>Entrega após briefing</span></div>
    <div class="trust-item"><b>Sem frete</b><span>Produção via página oficial</span></div>
    <div class="trust-item"><b>Direitos totais</b><span>Uso pago e orgânico</span></div>
    <div class="trust-item"><b class="num">9:16 nativo</b><span>Pronto para feed e Reels</span></div>
  </div>
</div>

<main>
  <section class="sec sec-no-border" id="diagnostico" data-empty="{{diagnostico_ads}}">
    <div class="wrap" data-r style="--d:0ms">
      <div class="sec-head">
        <div>
          <p class="sec-idx"><span class="num">01</span><span>Diagnóstico</span></p>
          <h2 class="sec-h">O que observamos nos anúncios atuais</h2>
        </div>
        <p class="sec-p">Leitura rápida da Biblioteca de Anúncios apontando o que hoje tende a segurar a retenção nos primeiros 3 segundos.</p>
      </div>
      <div class="diag-card">
        <div class="diag-label">
          <strong>Análise de abertura · {{nome}}</strong>
          <span class="num" data-empty="{{qtd_anuncios}}">{{qtd_anuncios}} anúncios avaliados</span>
        </div>
        <p class="diag-body">{{diagnostico_ads}}</p>
      </div>
    </div>
  </section>

  <section class="sec" id="hooks">
    <div class="wrap" data-r style="--d:60ms">
      <div class="sec-head">
        <div>
          <p class="sec-idx"><span class="num">02</span><span>Roteiros de teste</span></p>
          <h2 class="sec-h">3 hooks prontos para testar</h2>
        </div>
        <p class="sec-p">Cada abertura testa um gatilho diferente nos primeiros 3 segundos para isolar o ângulo vencedor antes de escalar verba.</p>
      </div>
      <div class="hooks">
        <article class="hook">
          <div class="hook-top"><span class="hook-angle">{{hook_1_angulo}}</span><span class="hook-num num">01</span></div>
          <p class="hook-txt">“{{hook_1}}”</p>
          <div class="hook-foot"><span>Primeiros 3s</span><span>Abertura falada + prova</span></div>
        </article>
        <article class="hook">
          <div class="hook-top"><span class="hook-angle">{{hook_2_angulo}}</span><span class="hook-num num">02</span></div>
          <p class="hook-txt">“{{hook_2}}”</p>
          <div class="hook-foot"><span>Primeiros 3s</span><span>Abertura falada + prova</span></div>
        </article>
        <article class="hook">
          <div class="hook-top"><span class="hook-angle">{{hook_3_angulo}}</span><span class="hook-num num">03</span></div>
          <p class="hook-txt">“{{hook_3}}”</p>
          <div class="hook-foot"><span>Primeiros 3s</span><span>Abertura falada + prova</span></div>
        </article>
      </div>
    </div>
  </section>

  <section class="cinema" id="portfolio">
    <div class="wrap" data-r style="--d:90ms">
      <div class="sec-head">
        <div>
          <p class="sec-idx"><span class="num">03</span><span>Sala de exibição</span></p>
          <h2 class="sec-h">Padrão de entrega em vídeo 9:16</h2>
        </div>
        <p class="sec-p">Ritmo natural de celular, close de textura e legendas limpas — pensados para performar no feed sem cara de comercial engessado.</p>
      </div>
      <div class="videos">
        <div class="vcard" data-empty="{{video_teste_url}}">
          <div class="vframe"><video controls playsinline preload="metadata" src="{{video_teste_url}}"></video></div>
          <div class="vmeta">
            <div class="vmeta-top"><span class="num">00 · Exclusivo</span><span>9:16 · 25s</span></div>
            <p class="vmeta-title">Vídeo-teste preparado para {{nome}}</p>
          </div>
        </div>
        <div class="vcard" data-empty="{{video_portfolio_1}}">
          <div class="vframe"><video controls playsinline preload="metadata" src="{{video_portfolio_1}}"></video></div>
          <div class="vmeta">
            <div class="vmeta-top"><span class="num">01 · Referência</span><span>Hands-Only POV</span></div>
            <p class="vmeta-title">Suplemento em gomas · rotina diária</p>
          </div>
        </div>
        <div class="vcard" data-empty="{{video_portfolio_2}}">
          <div class="vframe"><video controls playsinline preload="metadata" src="{{video_portfolio_2}}"></video></div>
          <div class="vmeta">
            <div class="vmeta-top"><span class="num">02 · Referência</span><span>Híbrido</span></div>
            <p class="vmeta-title">Gancho direto + prova de uso</p>
          </div>
        </div>
        <div class="vcard" data-empty="{{video_portfolio_3}}">
          <div class="vframe"><video controls playsinline preload="metadata" src="{{video_portfolio_3}}"></video></div>
          <div class="vmeta">
            <div class="vmeta-top"><span class="num">03 · Referência</span><span>Hands-Only POV</span></div>
            <p class="vmeta-title">Sérum facial · textura e absorção</p>
          </div>
        </div>
      </div>
      <div class="cinema-note">
        <span>Formato: MP4 vertical 1080×1920</span>
        <span>Entrega: versão legendada e versão limpa</span>
        <span>Compatível com Meta Ads, TikTok Ads e Reels</span>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap" data-r style="--d:60ms">
      <div class="sec-head">
        <div>
          <p class="sec-idx"><span class="num">04</span><span>Processo</span></p>
          <h2 class="sec-h">Como funciona o teste</h2>
        </div>
        <p class="sec-p">Fluxo direto para validar retenção e CPA sem comprometer semanas de produção.</p>
      </div>
      <div class="steps">
        <article class="step"><b class="num">01</b><h3>Escolha o ângulo</h3><p>Você aprova um dos hooks acima ou indica o produto prioritário da campanha atual.</p></article>
        <article class="step"><b class="num">02</b><h3>Produção em 48h a 72h</h3><p>Entregamos os criativos em 9:16 com variações de abertura prontas para subir no Gerenciador.</p></article>
        <article class="step"><b class="num">03</b><h3>Validação de retenção</h3><p>Você mede o ganho de 3s e o CPA no tráfego antes de decidir por qualquer volume recorrente.</p></article>
      </div>
    </div>
  </section>

  <section class="sec" id="duvidas">
    <div class="wrap faq-wrap" data-r style="--d:60ms">
      <div>
        <p class="sec-idx"><span class="num">05</span><span>Dúvidas</span></p>
        <h2 class="sec-h">Perguntas frequentes</h2>
        <p class="sec-p" style="margin-top:12px">Respostas diretas sobre logística, prazo e direitos de veiculação.</p>
      </div>
      <div class="faq">
        <details open><summary>Preciso enviar o produto físico pelo correio?${ICON_PLUS}</summary><p>Não. Trabalhamos a partir das fotos, vídeos e informações da página oficial do produto, eliminando frete e semanas de espera.</p></details>
        <details><summary>Qual é o prazo de entrega após aprovação?${ICON_PLUS}</summary><p>Entre 48h e 72h úteis após a confirmação do briefing e do produto escolhido.</p></details>
        <details><summary>Posso rodar os vídeos em tráfego pago sem restrição?${ICON_PLUS}</summary><p>Sim. Todos os criativos entregues incluem direitos perpétuos e irrestritos de veiculação em Meta Ads, TikTok Ads e canais orgânicos da marca.</p></details>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <div class="cta-box">
        <div>
          <h2 class="sec-h" style="margin-bottom:8px">Quer ver 1 vídeo-teste de 25s para {{nome}}</h2>
          <p class="sec-p">Escolha o canal mais rápido para receber a amostra personalizada do seu produto.</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-p" href="https://wa.me/5561995063917?text=Oi!%20Vi%20a%20pr%C3%A9via%20da%20{{nome}}%20e%20quero%20ver%20o%20v%C3%ADdeo-teste%20de%2025s." target="_blank" rel="noopener">Solicitar no WhatsApp</a>
          <a class="btn btn-s" href="mailto:kauabsousatech@gmail.com?subject=Teste%20UGC%20-%20{{nome}}">${ICON_MAIL}kauabsousatech@gmail.com</a>
        </div>
      </div>
    </div>
  </section>
</main>

<footer class="wrap foot">
  <span>Prévia preparada para {{nome}}</span>
  <span class="num">{{ano}} · Estúdio AI UGC Ads</span>
</footer>

<div class="bar">
  <a class="btn btn-p" href="https://wa.me/5561995063917?text=Oi!%20Vi%20a%20pr%C3%A9via%20da%20{{nome}}%20e%20quero%20ver%20o%20v%C3%ADdeo-teste%20de%2025s." target="_blank" rel="noopener">Solicitar vídeo-teste de 25s</a>
</div>
${JS_REVEAL}
</body>
</html>`,
    exemplo: {
      nome: "Serenar",
      categoria: "Beleza/Skincare",
      produto_alvo: "Sérum Vitamina C Leveza",
      qtd_anuncios: "14",
      diagnostico_ads: "Benefício genérico e foco em parcelamento, sem testar ângulos de Dor, Curiosidade ou Mito nos primeiros 3 segundos.",
      hook_1_angulo: "Dor",
      hook_1: "Sua pele ainda fica oleosa ou pinicando depois de passar vitamina C?",
      hook_2_angulo: "Curiosidade",
      hook_2: "Olha a velocidade com que esse sérum leve some na pele sem deixar brilho.",
      hook_3_angulo: "Mito",
      hook_3: "Vitamina C boa não precisa ser pesada nem custar caro — olha essa textura.",
      video_portfolio_1: "/portfolio/video1.mp4",
      video_portfolio_2: "/portfolio/video3-novas-regras.mp4",
      video_portfolio_3: "/portfolio/video4-serum.mp4",
    },
  },
  {
    slug: "ugc-preview-en",
    nome: "AI UGC Creative Test Preview · EN",
    resumo: "Boutique studio preview: Meta Ad diagnosis, 3 scroll-stopping hooks, 9:16 screening room, trust specs, and FAQ.",
    html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} · Ad Diagnosis and 3 Creative Hooks</title>
<style>${CSS_BASE}</style>
</head>
<body>
<nav class="nav" aria-label="Navigation">
  <div class="wrap nav-in">
    <div class="brand-group">
      <a class="brand" href="#top">{{nome}}</a>
      <span class="brand-sep" aria-hidden="true"></span>
      <span class="brand-sub">Creative brief</span>
    </div>
    <div class="links">
      <a href="#diagnosis">Diagnosis</a>
      <a href="#hooks">Hooks</a>
      <a href="#portfolio">Samples</a>
      <a href="#faq">FAQ</a>
    </div>
    <a class="btn btn-p btn-nav" href="mailto:kauabsousatech@gmail.com?subject=25s%20Test%20Ad%20for%20{{nome}}">Request test ad</a>
  </div>
</nav>

<header class="hero" id="top">
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow"><span class="dot" aria-hidden="true"></span>{{categoria}} · {{produto_alvo}}</span>
      <h1>3 scroll-stopping hooks to lower CPA for {{nome}}</h1>
      <p class="lead">A focused creative brief built around 3-second thumbstop rate and real texture proof, produced from your existing product page — zero shipping or studio overhead.</p>
      <p class="meta num" data-empty="{{qtd_anuncios}}">${ICON_EYE}<span>Based on {{qtd_anuncios}} active ads sampled from Meta Ad Library</span></p>
      <div class="acoes">
        <a class="btn btn-p" href="mailto:kauabsousatech@gmail.com?subject=25s%20Test%20Ad%20for%20{{nome}}">Request a 25s test ad</a>
        <a class="btn btn-s" href="#portfolio">Watch 9:16 samples</a>
      </div>
    </div>

    <aside class="brief" aria-label="Production specs">
      <div class="brief-head">
        <span>Delivery spec</span>
        <strong class="num">9:16 · 1080×1920</strong>
      </div>
      <div class="brief-rows">
        <div class="brief-row"><span>Target SKU</span><b>{{produto_alvo}}</b></div>
        <div class="brief-row"><span>Turnaround</span><b class="num">48–72 business hrs</b></div>
        <div class="brief-row"><span>Shipping</span><b>None required</b></div>
        <div class="brief-row"><span>Usage rights</span><b>Perpetual paid + org.</b></div>
      </div>
      <p class="brief-foot">Delivered captioned and ready for Meta Ads and TikTok Ads</p>
    </aside>
  </div>
</header>

<div class="trust" aria-label="Studio standards">
  <div class="wrap trust-grid">
    <div class="trust-item"><b class="num">48–72h</b><span>Turnaround after approval</span></div>
    <div class="trust-item"><b>No shipping</b><span>Built from your PDP assets</span></div>
    <div class="trust-item"><b>Full rights</b><span>Perpetual paid ad usage</span></div>
    <div class="trust-item"><b class="num">9:16 native</b><span>Ready for Reels &amp; TikTok</span></div>
  </div>
</div>

<main>
  <section class="sec sec-no-border" id="diagnosis" data-empty="{{diagnostico_ads}}">
    <div class="wrap" data-r style="--d:0ms">
      <div class="sec-head">
        <div>
          <p class="sec-idx"><span class="num">01</span><span>Diagnosis</span></p>
          <h2 class="sec-h">What we spotted in your current ads</h2>
        </div>
        <p class="sec-p">A quick read of your Meta Ad Library highlighting the opening gaps that typically cap thumbstop rate and lift CPA.</p>
      </div>
      <div class="diag-card">
        <div class="diag-label">
          <strong>Opening audit · {{nome}}</strong>
          <span class="num" data-empty="{{qtd_anuncios}}">{{qtd_anuncios}} active ads reviewed</span>
        </div>
        <p class="diag-body">{{diagnostico_ads}}</p>
      </div>
    </div>
  </section>

  <section class="sec" id="hooks">
    <div class="wrap" data-r style="--d:60ms">
      <div class="sec-head">
        <div>
          <p class="sec-idx"><span class="num">02</span><span>Test angles</span></p>
          <h2 class="sec-h">3 ready-to-test 3-second hooks</h2>
        </div>
        <p class="sec-p">Each opening isolates a distinct angle in the first 3 seconds so your team can identify the winning hook before scaling spend.</p>
      </div>
      <div class="hooks">
        <article class="hook">
          <div class="hook-top"><span class="hook-angle">{{hook_1_angulo}}</span><span class="hook-num num">01</span></div>
          <p class="hook-txt">“{{hook_1}}”</p>
          <div class="hook-foot"><span>First 3 seconds</span><span>Spoken hook + visual proof</span></div>
        </article>
        <article class="hook">
          <div class="hook-top"><span class="hook-angle">{{hook_2_angulo}}</span><span class="hook-num num">02</span></div>
          <p class="hook-txt">“{{hook_2}}”</p>
          <div class="hook-foot"><span>First 3 seconds</span><span>Spoken hook + visual proof</span></div>
        </article>
        <article class="hook">
          <div class="hook-top"><span class="hook-angle">{{hook_3_angulo}}</span><span class="hook-num num">03</span></div>
          <p class="hook-txt">“{{hook_3}}”</p>
          <div class="hook-foot"><span>First 3 seconds</span><span>Spoken hook + visual proof</span></div>
        </article>
      </div>
    </div>
  </section>

  <section class="cinema" id="portfolio">
    <div class="wrap" data-r style="--d:90ms">
      <div class="sec-head">
        <div>
          <p class="sec-idx"><span class="num">03</span><span>Screening room</span></p>
          <h2 class="sec-h">9:16 vertical creative standard</h2>
        </div>
        <p class="sec-p">Natural smartphone pacing with close-up texture proof and crisp captions — built to blend into the feed instead of looking like a studio spot.</p>
      </div>
      <div class="videos">
        <div class="vcard" data-empty="{{video_teste_url}}">
          <div class="vframe"><video controls playsinline preload="metadata" src="{{video_teste_url}}"></video></div>
          <div class="vmeta">
            <div class="vmeta-top"><span class="num">00 · Exclusive</span><span>9:16 · 25s</span></div>
            <p class="vmeta-title">Custom test ad for {{nome}}</p>
          </div>
        </div>
        <div class="vcard" data-empty="{{video_portfolio_1}}">
          <div class="vframe"><video controls playsinline preload="metadata" src="{{video_portfolio_1}}"></video></div>
          <div class="vmeta">
            <div class="vmeta-top"><span class="num">01 · Sample</span><span>Hands-Only POV</span></div>
            <p class="vmeta-title">Daily gummies · routine demo</p>
          </div>
        </div>
        <div class="vcard" data-empty="{{video_portfolio_2}}">
          <div class="vframe"><video controls playsinline preload="metadata" src="{{video_portfolio_2}}"></video></div>
          <div class="vmeta">
            <div class="vmeta-top"><span class="num">02 · Sample</span><span>Hybrid</span></div>
            <p class="vmeta-title">Direct hook + close-up proof</p>
          </div>
        </div>
        <div class="vcard" data-empty="{{video_portfolio_3}}">
          <div class="vframe"><video controls playsinline preload="metadata" src="{{video_portfolio_3}}"></video></div>
          <div class="vmeta">
            <div class="vmeta-top"><span class="num">03 · Sample</span><span>Hands-Only POV</span></div>
            <p class="vmeta-title">Facial serum · texture &amp; absorption</p>
          </div>
        </div>
      </div>
      <div class="cinema-note">
        <span>Format: MP4 vertical 1080×1920</span>
        <span>Delivery: captioned + clean master files</span>
        <span>Ready for Meta Ads, TikTok Ads &amp; Reels</span>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap" data-r style="--d:60ms">
      <div class="sec-head">
        <div>
          <p class="sec-idx"><span class="num">04</span><span>Workflow</span></p>
          <h2 class="sec-h">How the test works</h2>
        </div>
        <p class="sec-p">A low-friction workflow designed to validate hold rate and CPA before committing to ongoing production.</p>
      </div>
      <div class="steps">
        <article class="step"><b class="num">01</b><h3>Pick the angle</h3><p>Approve one of the hooks above or point us to your priority hero SKU for the quarter.</p></article>
        <article class="step"><b class="num">02</b><h3>48–72h turnaround</h3><p>Receive ready-to-launch 9:16 variations formatted cleanly for Meta and TikTok Ads.</p></article>
        <article class="step"><b class="num">03</b><h3>Validate retention</h3><p>Measure 3-second hold rate and CPA in your ad account before discussing any monthly volume.</p></article>
      </div>
    </div>
  </section>

  <section class="sec" id="faq">
    <div class="wrap faq-wrap" data-r style="--d:60ms">
      <div>
        <p class="sec-idx"><span class="num">05</span><span>FAQ</span></p>
        <h2 class="sec-h">Common questions</h2>
        <p class="sec-p" style="margin-top:12px">Clear answers on shipping, turnaround time, and paid media usage rights.</p>
      </div>
      <div class="faq">
        <details open><summary>Do we need to ship physical products?${ICON_PLUS}</summary><p>No. We work directly from your product page photos, clips, and specs — saving shipping costs and weeks of turnaround.</p></details>
        <details><summary>How fast is delivery?${ICON_PLUS}</summary><p>48 to 72 business hours after confirming the target product and hook angle.</p></details>
        <details><summary>Do we get full paid ad usage rights?${ICON_PLUS}</summary><p>Yes. Every delivered creative includes perpetual, unrestricted paid and organic usage rights across Meta, TikTok, and YouTube.</p></details>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <div class="cta-box">
        <div>
          <h2 class="sec-h" style="margin-bottom:8px">Want a 25s test ad sample for {{nome}}</h2>
          <p class="sec-p">Reach out directly via email or WhatsApp to request your custom sample.</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-p" href="mailto:kauabsousatech@gmail.com?subject=25s%20Test%20Ad%20for%20{{nome}}">${ICON_MAIL}kauabsousatech@gmail.com</a>
          <a class="btn btn-s" href="https://wa.me/5561995063917?text=Hi!%20I%20saw%20the%20preview%20for%20{{nome}}%20and%20want%20to%20see%20a%2025s%20test%20ad." target="_blank" rel="noopener">WhatsApp +55 61 99506-3917</a>
        </div>
      </div>
    </div>
  </section>
</main>

<footer class="wrap foot">
  <span>Prepared for {{nome}}</span>
  <span class="num">{{ano}} · AI UGC Creative Studio</span>
</footer>

<div class="bar">
  <a class="btn btn-p" href="mailto:kauabsousatech@gmail.com?subject=25s%20Test%20Ad%20for%20{{nome}}">Request a 25s test ad</a>
</div>
${JS_REVEAL}
</body>
</html>`,
    exemplo: {
      nome: "Wildfleur",
      categoria: "Beauty/Skincare",
      produto_alvo: "15% Pure + Stabilized Vitamin C",
      qtd_anuncios: "12",
      diagnostico_ads: "Current Meta ads rely on static product shots without a 3-second hook.",
      hook_1_angulo: "Pain",
      hook_1: "Stop layering 5 serums if your skin barrier is already damaged.",
      hook_2_angulo: "Curiosity",
      hook_2: "The 3-second texture test that explains why this serum sells out.",
      hook_3_angulo: "Myth",
      hook_3: "Higher percentage doesn't mean better glow — stability does.",
      video_portfolio_1: "/portfolio/video1-en.mp4",
      video_portfolio_2: "/portfolio/video2-en.mp4",
      video_portfolio_3: "/portfolio/video4-serum-en.mp4",
    },
  },
];
