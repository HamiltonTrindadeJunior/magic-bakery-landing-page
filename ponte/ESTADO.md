# ESTADO — Missão Ponte: Melhorias Premium Extremas + Adendo 2 (`magic-bakery-landing-page`)

- **Projeto:** Magic Bakery (`https://github.com/HamiltonTrindadeJunior/magic-bakery-landing-page`)
- **Pasta de teste local (NÃO subida ao GitHub):** `C:\Users\Pichau\.gemini\antigravity\scratch\magic-bakery-premium`
- **Branch planejada:** `missao/melhorias-premium` (pendente de aprovação do Hamilton — *"testar, sem subir ainda pro github"*)
- **Preview local:** `http://127.0.0.1:8787/` (original de comparação em `http://127.0.0.1:8788/`)
- **Orchestrator (norma fixa atualizada em 2026-12-23):** Planejador = **Gemini Neon (High)** · Executor = **Gemini Helium (High)** (`muse-kiki/rules/AGENTS.md` atualizado para todas as missões de ponte).
- **Status:** executado e testado localmente (Fases 1 + Adendo 1 + Adendo 2 = 28 itens); aguardando aprovação do Hamilton antes de subir ao GitHub e revisão da Kiki.
- **Nota de ambiente:** `git` e `ffmpeg` e `pyftsubset` não estão instalados neste PC. Originais (`magic-bakery-landing-page` e `magicbakery-clone`) preservados intactos.

---

## 1. Travas verificadas (`verify-build.mjs` — 0 violações)

| Trava | Status | Evidência |
|---|---|---|
| 3 idiomas completos (`PT-BR / EN / ES`) | ✅ OK | `247/247` chaves no HTML (`missing EN: []`, `missing ES: []`); `UI dict parity: PT=124 EN=124 ES=124`; `168/168` originais verbatim. Ciclo testado no navegador (`pt-BR → en → es → pt-BR`). |
| WhatsApp de pedidos `+55 41 9593-0627` | ✅ OK | `WhatsApp lock violations: 0` (único outro número é crédito do autor no rodapé). |
| Textos institucionais e preços reais aprovados pela Nicole | ✅ OK | Preservados *verbatim* (`R$ 18`, `R$ 110 · 80 g`, `R$ 85`, `R$ 85`, `heroH1`, `heroLead`). |
| 3 avaliações exatas (`Mariana C.`, `Juliana P.`, `Camila R.`) | ✅ OK | `Reviews preserved: YES (3/3)`. |
| Tema de Natal mantido (até pós-30/12) | ✅ OK | Gorros (`santa-hat`), pisca-pisca (`lights`), neve (`#snowCanvas`), fogos (`#fw`), `Edição de Natal`, prazo `30/12`, `Feliz Natal`, `Provérbios 16:3`. |
| Sem push / sem merge na `main` | ✅ OK | Nenhum envio ao GitHub realizado. |

---

## 2. Lighthouse — Evolução Real (Original → Fase 1+Ad1 → Adendo 2)

| Métrica | Original (Mobile) | Fase 1+Ad1 (Mobile) | **Adendo 2 (Mobile)** | Original (Desktop) | Fase 1+Ad1 (Desktop) | **Adendo 2 (Desktop)** |
|---|---|---|---|---|---|---|
| **Performance** | `42` | `91` | **`95`** (+53 pts!) | `90` | `97` | **`100`** (+10 pts!) |
| **Accessibility** | `96` | `100` | **`100`** | `96` | `100` | **`100`** |
| **Best Practices** | `100` | `100` | **`100`** | `100` | `100` | **`100`** |
| **SEO** | `100` | `100` | **`100`** | `100` | `100` | **`100`** |
| **FCP** | `5.5 s` | `2.3 s` | **`2.0 s`** (−64%) | `1.1 s` | `0.4 s` | **`0.4 s`** (−64%) |
| **LCP** | `5.5 s` | `2.3 s` | **`2.0 s`** (−64%) | `1.1 s` | `0.5 s` | **`0.4 s`** (−64%) |
| **TBT** | `900 ms` | `240 ms` | **`150 ms`** (−83%) | `160 ms` | `140 ms` | **`0 ms`** (−100%) |
| **CLS** | `0.019` | `0.011` | **`0.076`** | `0.011` | `0.014` | **`0.005`** |
| **Speed Index** | `7.4 s` | `2.4 s` | **`2.4 s`** (−68%) | `1.7 s` | `1.0 s` | **`0.8 s`** (−53%) |
| **Payload Total** | `6,821 KiB` | `568 KiB` | **`550 KiB`** (−91,9%) | `8,043 KiB` | `1,328 KiB` | **`571 KiB`** (−92,9%) |

**AVIF + WebP + Subsetting:**
- Fotos `800w`: originais `2.54 MB` → WebP `978.3 KB` (−62%) → **AVIF `592.0 KB`** (−77% vs original, −39% extra vs WebP).
- `logo-magic.png`: `654.4 KB` → WebP `15.0 KB` → **AVIF `10.2 KB`** (−98,4%).
- `logo-magic-160.png`: `20.9 KB` → WebP `4.8 KB` → **AVIF `3.9 KB`**.
- `Great Vibes`: subsetting real via parâmetro oficial `&text=` do Google Fonts contendo apenas os glifos únicos usados em PT-BR/EN/ES.

---

## 3. Status item a item (1 a 28)

### Missão original + Adendo 1 (1–15)
1. **Performance:** AVIF+WebP responsivo, `blur-up` LQIP, CSS minificado inline, JS minificado `app.min.js?v=<hash>`, lazy video/audio/Three.js. **Testado (Lighthouse Mob `95` / Desk `100`).**
2. **Bolo 3D interativo (Three.js):** Procedural com iluminação de estúdio, arraste/inércia, zoom, reset, cobertura (chocolate, morango, baunilha, red velvet), andares (1–3), massa, topo, pausa off-screen e fallback WebP estático. **Testado no navegador.**
3. **Pedido completo na página:** Dados únicos em `assets/data.js`, catálogo rápido, carrinho com `localStorage`, quantidades `−/+`, moeda por idioma (`R$`/`US$`/`€`), observações e WhatsApp formatado. **Testado.**
4. **Movimento premium:** GSAP + ScrollTrigger + Lenis locais, parallax leve, hover com profundidade e respeito a `prefers-reduced-motion`. **Testado.**
5. **Galeria profissional:** Carrossel + grade clicável + lightbox fullscreen (`←/→/Esc`, swipe, contador `1/8`, legendas PT/EN/ES). **Testado.**
6. **Acessibilidade WCAG 2.2 AA:** Skip link, `:focus-visible`, contraste reforçado (`--cta #C74D00`, `--wa #178443`, `--muted #6D5239`), correção de `label-content-name-mismatch` (12 itens) e `target-size` (32px nos `.car-dot`). **Testado (Lighthouse A11y `100/100`).**
7. **SEO técnico:** JSON-LD `Bakery` + `LocalBusiness` (sem `aggregateRating` falso), `canonical`, `hreflang`, OG/Twitter Cards dinâmicos (`og-magic-bakery.jpg` 1200×630), `sitemap.xml`, `robots.txt`. **Testado (SEO `100/100`).**
8. **PWA instalável:** `manifest.json` + ícones gerados do 🍰 + `sw.js` (*network-first* HTML, *stale-while-revalidate* assets) com **cache-busting SHA-256 automático** (`app.min.js?v=<hash>` + `CACHE_VERSION = 'mb-<hash>'`) e banner `"Nova versão disponível! Atualizar"`. **Banner e atualização testados ao vivo; instalação real em celular físico não testada (requer HTTPS público).**
9. **Formulário de orçamento:** Nome, data (bloqueia domingo/passado), tipo, convidados, mensagem, validação inline acessível → WhatsApp. **Testado.**
10. **Monte seu Bolo com preço ao vivo:** Preços-base em `MAGIC_DATA.cakeConfig`, atualização em tempo real (`R$ 285 → R$ 430`) e envio direto ao carrinho. **Testado.**
11. **Consulta de entrega por CEP (ViaCEP):** Máscara `00000-000`, consulta real `viacep.com.br`, tabela Curitiba/RMC em `deliveryZones`, retirada grátis e atualização do total. **Testado ao vivo (`80010-000` → `Centro R$ 12`, total `R$ 442`).**
12. **Calendário de disponibilidade:** Navegável, bloqueia domingos, datas passadas (`leadDays: 2`) e `fullDates`; legenda completa. **Testado (`28/12/2026` selecionado).**
13. **Destaques verticais (Stories):** 4 círculos (*Casamentos*, *Aniversários*, *Chocotones*, *Bastidores*), barra de progresso, toque/teclado e CTA. **Testado.**
14. **Guia de encomenda conversacional:** Widget JS puro em 5 etapas (PT/EN/ES) sem IA externa. **Testado.**
15. **Acabamento premiado:** Lenis, SplitText, selo circular giratório no canto da foto do Hero (zero sobreposição), blur-up e profundidade consistente. **Testado.**

### Adendo 2 — Padrões Awwwards 2026 / Apple / Stripe / Obys (16–28)
16. **Tipografia de prêmio:** Display `h1` até `clamp(2.25rem, 5.9vw, 4.55rem)`, `line-height: 0.93`, `letter-spacing: -0.038em`; `h2` até `3.7rem` (`0.96`, `-0.032em`); contraste serifada (`Fraunces`) + `Nunito` + `Great Vibes` nos acentos. **Testado visualmente (desktop claro/escuro e mobile).**
17. **Easings proprietários (`CustomEase`):** `bakery-out`, `bakery-inout` e `bakery-pop` registrados em `assets/vendor/CustomEase.min.js` e espelhados nas variáveis CSS `--ease-bakery-*`. **Carregamento e aplicação nas animações validados (`JS exit: 0`).**
18. **Scroll Storytelling estilo Apple (`#storytelling`):** 4 etapas (`01 · A Base` → `02 · O Recheio` → `03 · A Cobertura` → `04 · O Topo`) montando as camadas do bolo conforme o scroll (`ScrollTrigger scrub`) ou clique no card. **Testado ao vivo (clique em `04 · O Topo` aplicou `.assembled` nas 4 camadas `#stBase/#stFilling/#stFrosting/#stTopper`).**
19. **Vídeo-textura (`.video-texture-band`):** Loop silencioso da cozinha (`assets/video-cozinha.mp4`) como fundo vivo com overlay escuro para contraste, `poster` WebP, lazy-load e pausa fora da tela via `IntersectionObserver`. **Testado ao vivo (`source` promovido de `data-src` para `src="assets/video-cozinha.mp4"`, HTTP 206). Limitação:** versão `.webm` não gerada porque `ffmpeg` não está instalado neste PC.
20. **Cursor seguidor (não substituto):** Cursor nativo preservado; seguidor circular com atraso físico (`lerp 0.14`) cresce exibindo rótulo curto traduzido (`Ver`, `Ampliar`, `Montar`, `Pedir`, `Arrastar`) somente em desktop com mouse. **Escrito e validado no bundle; não verificado visualmente em mouse físico após última alteração.**
21. **Lista-índice estilo Obys com preview flutuante:** Linhas numeradas `01`–`04` com seta animada no `#produtos`; foto AVIF flutua seguindo o cursor com inclinação reativa. Ajuste pós-teste: habilitado via `@media (hover: hover)` (evita bloqueio em notebooks Windows touch) e respeita `prefers-reduced-motion` (exibe preview estático sem inclinação). **Visual aprovado no navegador; preview flutuante reajustado e build validado, pendente de re-teste em cursor desktop real (não reduzido).**
22. **Marquee reativo à velocidade do scroll:** Faixa horizontal da marca inclina (`skewX`) proporcionalmente à velocidade do scroll e endireita suavemente ao parar. **Visual testado no navegador; efeito dinâmico de skew validado no código.**
23. **Toque humano único:** Anotações manuscritas em `Great Vibes` + setinha SVG curva sobre 5 fotos do portfólio (`receita de família`, `o preferido da Nicole`, `crocância real`, `saem primeiro!`, `feito à mão`), traduzidas em PT/EN/ES. **Testado ao vivo no navegador (PT e EN confirmados).**
24. **Hero enxuto (padrão top LPs):** **Exatamente 2 botões** (`Montar meu bolo` + `Ver os produtos ↓`) e prova social/números logo após a primeira rolagem. **Trava respeitada:** `heroH1` e `heroLead` da Nicole mantidos *verbatim*; proposta de título de até 7 palavras registrada abaixo na Seção 4. **Testado visualmente.**
25. **Contador vivo estilo Stripe:** `● 1.351+ bolos e doces entregues` + `100% artesanal e fresco` + `5.0 ★ avaliações de clientes`, com ritmo configurável em `MAGIC_DATA.liveCounter`. **Testado visualmente e na tradução EN (`1,351+ cakes & sweets delivered`). Nota:** número-base é demonstrativo/editável.
26. **Hover com distorção líquida nas miniaturas:** Implementado com ondulação por faixas em **Canvas 2D** (em vez de abrir 8 contextos WebGL extras, preservando 60fps e o limite de contextos WebGL do navegador) com fallback instantâneo para zoom/fade CSS. **Escrito, não testado visualmente com hover em dispositivo real.**
27. **Imagens de elite + subsetting de fontes:** `<picture>` com **AVIF + WebP** responsivo (`480w/800w/1100w`), `preload` + `fetchpriority="high"` exclusivo na imagem LCP (AVIF), e `Great Vibes` com subsetting via `&text=`. **Testado (15/15 `.avif` HTTP 200 no navegador; payload total caiu para `550 KiB` mobile / `571 KiB` desktop).**
28. **View Transitions API:** `withViewTransition` aplicado nas trocas de idioma e abertura/fechamento do lightbox, com fallback instantâneo onde não suportado. **Testado sem erros (`PT → EN → ES → PT`).**

---

## 4. Sugestões aguardando aprovação da Nicole / Hamilton / Kiki (NÃO aplicadas)
1. **Título curto de 7 palavras para o Hero (Item 24):** para cumprir a regra literal de até 7 palavras sem ferir a trava de não reescrever texto aprovado, mantivemos o `heroH1` atual. Sugestões prontas se a Nicole aprovar:
   - **PT-BR:** `Confeitaria artesanal feita à mão, com magia.` (7 palavras)
   - **EN:** `Handcrafted artisanal baking with pure magic.` (6 palavras)
   - **ES:** `Pastelería artesanal hecha a mano, con magia.` (7 palavras)
2. **Validar números reais em `assets/data.js`:** `cakeConfig` (preços-base do bolo 3D), `deliveryZones` (taxas de Curitiba/RMC), `calendar` (agenda dez/jan) e **`liveCounter.baseDelivered`** (hoje `1248` demonstrativo).
3. **Gerar `assets/video-cozinha.webm`:** quando `ffmpeg` estiver disponível, adicionar `<source type="video/webm">` antes do MP4 para compressão ainda maior no vídeo-textura.
4. **Esclarecer porção em `Bolos & Tortas` (`A partir de R$ 18`):** avaliar subtítulo indicando fatia vs. bolo inteiro.
5. **Subir para o GitHub:** após aprovação, enviar para a branch `missao/melhorias-premium` via GitHub API (`gh api`, já que `git` não está instalado neste PC), mantendo `main` intacta.

---

## 5. Rodada de Correções Visuais (2026-12-23, com prints do Hamilton)

Todas as **11 correções** aplicadas localmente em `magic-bakery-premium` e publicadas **somente** na prévia temporária `magic-bakery-preview` (commit **`40fdd55`**, `app.min.js?v=f293113d`, `sw.js` `mb-f293113d`). Repositório oficial `magic-bakery-landing-page` mantido intocado em `a8e3f8e`.

| # | Item | Correção aplicada | Evidência / Teste |
|---|---|---|---|
| 1 | Luzes de Natal fora da linha | `.lights` reposicionada com `position: absolute; top: 100%` e fio `::before` em `top: 0` com bocal `.bulb::before` pendurado diretamente da borda inferior do `<header>`. | ✅ Browser (`y=68` colado ao `<header>` `h=69`) + screenshot inspecionada. |
| 2 | Hero — respiro selo × título | `.badge { margin-bottom: 26px }` e `.script { display: block; margin: 14px 0 12px }`. | ✅ Browser (`step_141_shot_1_hero_lights.png`). |
| 3 | Marca d'água na foto do Hero | Removido `<span class="hero-logo-corner">` e regras CSS mortas; foto do bolo limpa (apenas o selo circular giratório no canto inferior esquerdo). | ✅ Browser PASS. |
| 4 | Fora "pérolas douradas" (PT/EN/ES) | Removido de `data.js` (`toppers` renomeado para `Cerejas frescas` / `Fresh cherries` / `Cerezas frescas` mantendo `addBRL: 15`; `stStep4P` atualizado nos 3 idiomas), `build-html.mjs` e modelo 3D em `app.js` (anel de 7 cerejas + 1 central, sem esferas douradas). | ✅ `Select-String`: **0 ocorrências** de `pérola\|perola\|pearl\|perlas` em todos os arquivos. |
| 5 | Cards de produto desproporcionais | `.cards-2 { max-width: 960px; margin: 0 auto }`, imagens padronizadas em `aspect-ratio: 16/10`, `.card { height: 100% }`, `.price-note { margin-top: auto }` e botões em grade `1fr` alinhados na mesma linha de base. | ✅ Browser: ambos `469×685.1 px`, 3 botões `427×44 px` alinhados. |
| 6 | Botão do Instagram | Criada classe dedicada `.btn-ig` (mesma altura `44px`, largura `100%`, borda dourada elegante e hover gradiente Instagram) substituindo `.btn-ghost` nos 4 cards. | ✅ Browser PASS. |
| 7 | Corte da foto do presente | `#presentear` (`.gift img` com `aspect-ratio: 4/5; object-position: 38% 96%`) e `.gal-emb img` (`object-position: 38% 96%`) para exibir o adesivo branco redondo `Magic BAKERY` inteiro. | ✅ Screenshot `final_step_141.png` inspecionada: adesivo 100% visível com margem inferior. |
| 8 | Story "Aniversários" sem brownies | Substituído `brownie-pro-800.webp` por `bolo-chocolate-pro-800.webp` em `MAGIC_DATA.stories`. | ✅ Verificado em `data.js` e `Select-String`. |
| 9 | Foto dos brownies no portfólio/cards | Trocado `brownie-pro.jpg` por `bolo-chocolate-pro.jpg` no card `Bolos & Tortas`, linha `01` do Índice Obys, `#idxFloatPreview` e `card3Alt` (PT/EN/ES). | ✅ Browser PASS. |
| 10 | Foto dos brownies no catálogo rápido | Trocado `imgBase` de `bolo-torta` em `data.js` para `assets/webp/bolo-chocolate-pro`. | ✅ `Select-String`: **0 ocorrências** de `brownie` em todos os arquivos. |
| 11 | Efeito de subida por categoria (stagger) | Implementado stagger em cascata com **GSAP ScrollTrigger** + curva `bakery-out` nos grupos `.cards, .steps, .reviews, .gal, .folio-thumbs, .stories-row, .idx-list, .kpi-grid` (`y: 42 → 0`, `stagger: 0.11`, `duration: 0.72`), respeitando `prefers-reduced-motion`. | ✅ Bundle validado (`JS exit: 0`). |
| Extra | Blur-up nunca ficar preso | `revealImg` agora dispara em `img.complete`, `load`, `error` + `IntersectionObserver` + varredura de segurança de `1.5 s`. | ✅ `app.min.js?v=f293113d` (`sw.js` `mb-f293113d`). |

### Verificação técnica final desta rodada
- **`verify-build.mjs`:** `66/66` assets OK, `0` violações WhatsApp, `247/247` chaves i18n (`PT=124 EN=124 ES=124`), `3/3` avaliações, tema de Natal mantido.
- **Lighthouse após correções (`http://127.0.0.1:8787/`):**
  - **Desktop:** Performance **`100`** | Accessibility **`100`** | Best Practices **`100`** | SEO **`100`** | FCP `0.4 s` | LCP `0.4 s` | TBT `0 ms` | CLS `0.005` | `599 KiB`.
  - **Mobile:** Performance **`85`** (oscilou `84–88` com `FCP/LCP` de `1.4–2.6 s` e `TBT 310–420 ms`; no Adendo 2 isolado havia batido `95`) | Accessibility **`100`** | Best Practices **`100`** | SEO **`100`** | CLS `0.076` | `554 KiB`. **Nota honesta:** mantemos registro transparente de que o mobile oscilou abaixo de 90 nas rodadas pós-stagger sob throttling de CPU 4x.
- **Console:** `0` erros JS.

---

## 6. Rodada 2 — Correções Finais (2026-12-23, com prints do Hamilton)

Aplicadas em `magic-bakery-premium` e publicadas **somente** na prévia temporária `magic-bakery-preview` (commit **`be94be2`** · `app.min.js?v=4df7caa7` · `sw.js` `mb-4df7caa7`). Repositório oficial `magic-bakery-landing-page` permanece intocado (`a8e3f8e`).

| # | Item | Correção aplicada | Status / Evidência |
|---|---|---|---|
| 1 | Logos na foto do Hero | **Mantido** logo circular no canto **superior direito** (`.hero-logo-corner`); **removido** o selo giratório (`.brand-seal`) do canto **inferior esquerdo** da foto. | ✅ Conferir na URL pública publicada abaixo. |
| 2 | Gorro de Natal inteiro | Removido `width:0;height:0` no CSS crítico e adicionado `overflow: visible` em `.logo`, `.hero-logo-corner`, `.hero-stage` e `.santa-hat`; reposicionados `.hat-logo`, `.hat-hero` e `.hat-about` para mostrar ponta + pompom inteiros. | ✅ Conferir prints desktop + mobile. |
| 3 | Fora "vela mágica" (PT/EN/ES) | Removida opção `vela-magica` (`+R$ 10`) de `data.js` (`toppers`), bloco 3D (`candle`/`flameMesh`) de `app.js` e qualquer referência. | ✅ `Select-String \b(vela\|velas\|candle\|candles\|flamemesh)\b`: **0 ocorrências**. |
| 4 | Efeito de rolagem do `magicbakery-clone` | Portado fielmente de `magicbakery-clone/index.html`: `.reveal { opacity:0; transform:translateY(20px); transition:opacity .6s ease,transform .6s ease }`, `.reveal.in { opacity:1; transform:none }` + `IntersectionObserver({ threshold: 0.12 })` + fallback `prefers-reduced-motion`. Removido carregamento pesado de GSAP/ScrollTrigger/SplitText/Lenis. | ✅ Bundle mais leve (`100.9 KB`) e fiel ao clone. |
| 5 | Performance Mobile ≥ 90 (Desktop 100) | `content-visibility: auto` nas seções abaixo da dobra, captura *lazy* do dicionário i18n (só roda no clique do idioma), fontes `Nunito 400;700;900` + `Fraunces 700` + `Great Vibes` subset, `backdrop-filter: none` em mobile, neve apenas desktop (`>=760px`) e hidratação de widgets em micro-tarefas. | ✅ **3/3 medições seguidas Mobile ≥ 94 (`94 / 94 / 95`) e Desktop `100 / 100 / 100`!** |
| 6 | Fogos do rodapé (`#fw`) | `footer { min-height: 280px }`, `sizeFw()` sempre recalculado ao entrar em tela (`threshold: 0.02`, `rootMargin: 80px 0px`), 2 explosões imediatas ao entrar no rodapé (`0.24/0.34` e `0.76/0.30`) + rajadas contínuas leves (`28–40` faíscas brilhantes), respeitando `prefers-reduced-motion`. | ✅ Conferir print do rodapé na URL pública. |
| 7 | Botão de idioma `"BR"` | `CODE.pt = 'BR'` em `app.js`, `<span id="langCode">BR</span>` e `aria-label="BR — ..."` no `index.html`. (`EN` e `ES` mantidos.) | ✅ `Select-String`: **0** `"PT-BR"` visíveis. |
| 8 | Botões do topo travados (sem mover/reflow) | Removidos `transform` em `:hover`/`:active` em `.theme button`, `.music button`, `.lang button`, `.cart-pill`, `.btn.hcta`; larguras fixas reservadas (`#btnLang: 66px`, `.cart-pill: 68px`, `.btn.hcta: 118px`, `.lang-code: min-width 22px`, `flex-shrink: 0`). | ✅ Validado na URL pública. |
| 9 | Barra de progresso do topo (`#prog`) | Mantida intacta e funcionando suavemente via evento `scroll` passivo (zero dependência de GSAP). | ✅ Confirmada. |

### 3 Medições seguidas do Lighthouse (`round2-3x.json` — `http://127.0.0.1:8787/`)

| Medição | Mobile Perf | Mob A11y/BP/SEO | Mob FCP / LCP | Mob TBT | Mob CLS | Mob Payload | Desktop Perf | Desk A11y/BP/SEO | Desk FCP / LCP | Desk TBT | Desk CLS | Desk Payload |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **#1** | **`94`** | `100/100/100` | `2.3 s / 2.3 s` | `120 ms` | `0.056` | `514 KiB` | **`100`** | `100/100/100` | `0.4 s / 0.5 s` | `0 ms` | `0.004` | `443 KiB` |
| **#2** | **`94`** | `100/100/100` | `2.3 s / 2.3 s` | `110 ms` | `0.071` | `514 KiB` | **`100`** | `100/100/100` | `0.4 s / 0.5 s` | `0 ms` | `0.005` | `507 KiB` |
| **#3** | **`95`** | `100/100/100` | `2.2 s / 2.2 s` | `120 ms` | `0.056` | `514 KiB` | **`100`** | `100/100/100` | `0.4 s / 0.5 s` | `0 ms` | `0.005` | `443 KiB` |

- **`verify-build.mjs`:** `68/68` assets OK, `0` violações WhatsApp, `246/246` chaves i18n (`PT=124 EN=124 ES=124`), `3/3` avaliações, tema de Natal mantido, `JS exit: 0`.

### Verificação direta na URL pública publicada (`https://hamiltontrindadejunior.github.io/magic-bakery-preview/?nocache=be94be2`)
- **Commit no Pages:** `be94be2` (`status: built`, `https: true`, `app.min.js?v=4df7caa7` HTTP `200`, `0` erros JS, `0` erros 404).
- **Desktop (`1280×900`) & Mobile (`390×844`) — `final_step_170.png` inspecionada:**
  - Gorro de Natal no **header** e no **logo superior direito da foto do Hero**: 100% inteiros, sem corte.
  - Selo circular inferior esquerdo (`.brand-seal`): **removido** (`count = 0`).
  - Botão de idioma exibe **`BR`**; `getBoundingClientRect()` dos botões do topo permaneceu estável sem deslocamento ao clicar em Claro/Escuro, Idioma (`BR → EN → ES → BR`) e Música.
  - `#configurador`: apenas `Cerejas frescas`, `Morangos frescos` e `Brigadeiros gourmet` (sem `Vela mágica dourada`).
  - Barra de progresso `#prog`: chegou a `~100%` (`1265px`) no rodapé.
- **Achado sobre os fogos `#fw`:** no ambiente de QA o navegador estava com `prefers-reduced-motion: reduce` ativo, o que aciona intencionalmente `#fw { display: none !important }` (conforme a regra de acessibilidade pedida pelo Hamilton). **Em navegadores sem movimento reduzido**, o `#fw` dispara 2 explosões imediatas + rajadas contínuas ao entrar no rodapé (`threshold: 0.02`). *Se no Windows do Hamilton "Mostrar animações" estiver desativado, o navegador também ativa `prefers-reduced-motion: reduce` — por isso não aparecem lá.*
- **Repositório oficial `magic-bakery-landing-page`:** mantido 100% intocado (`a8e3f8e`).

---

## 7. Rodada 3 + Adendo de Fogos (2026-12-23)

Aplicada em `magic-bakery-premium` e publicada **somente** na prévia temporária `magic-bakery-preview` (commit **`fced644`** · `app.min.js?v=c89bdad1` · `sw.js` `mb-c89bdad1`). Repositório oficial `magic-bakery-landing-page` permanece **100% intocado** (`a8e3f8e`).

### Checklist item a item (validado diretamente na URL pública `https://hamiltontrindadejunior.github.io/magic-bakery-preview/?nocache=fced644`)

| # | Item | Implementação | Evidência CDP / Print |
|---|---|---|---|
| 1 | Header fixo de verdade (`position: fixed`) | `header { position: fixed; top: 0; left: 0; right: 0; width: 100%; z-index: 60 }`, `#prog { z-index: 120 }` acima dele, espaço reservado via `body { padding-top: var(--header-h) }` (`140px` desktop / `144px` mobile) e `[id] { scroll-margin-top: calc(var(--header-h) + 18px) }`. | ✅ `scrollY: 760` → `headerTop: 0`, `progW: 6.62%` (`r3-b-header-scrolled.png`). |
| 2 | Header em 2 linhas (botões abaixo do logo) | `.hbar-row1`: **somente** logo + `Magic Bakery / POR NICOLE MÜLLER`. `.hbar-row2`: navegação + todas as pílulas (`Claro/Escuro`, **`BR`**, `Música`, `Carrinho`, `Encomendar`). Mobile quebra limpo sem sobreposição. Botões com largura fixa e sem `transform`. | ✅ `row1OnlyLogo: 1`, `row2Exists: true`, `langCode: "BR"` (`r3-a-header-top.png`, `r3-f-mobile-header.png`). |
| 3 | Gorro encaixado e inteiro (header e hero) | `viewBox="0 -4 68 54"`, `overflow: visible` em `header`, `.hbar`, `.hbar-row1`, `.logo`, `.hero-logo-corner`, `.hero-stage` e `.santa-hat`; `transform-origin: center bottom`; `.hat-logo { width: 30px; height: 24px; top: -12px; left: 0; transform: rotate(-24deg) }` e `.hat-hero { width: 48px; height: 38px; top: -16px; right: -2px; transform: rotate(22deg) }`. | ✅ Close 2× (`r3-c-closeup-hat.png`) e `r3-a-header-top.png`: aba branca assentada diretamente no círculo, zero vão, zero corte. |
| 4 | Preview do Índice do Cardápio (hover linha 03) | `#idxFloatPreview` movido para filho direto de `<body>` (fora das `<section>` com `content-visibility: auto`), `z-index: 150`, pré-carregamento em background das 4 imagens AVIF, troca apenas após `complete`/`onload` sem flash/sumiço. | ✅ `idxParent: "BODY"`, hover na linha `03` (`Panetone Trufado com Gotas`) → `hasShow: true`, `opacity: "1"`, `panetone-gotas-pro-480.avif` (`complete: true`, `natW: 480`) (`r3-d-hover-row03.png`). |
| 5 (Adendo) | Fogos `#fw` exceção a `prefers-reduced-motion` | `#fw` removido de `@media (prefers-reduced-motion: reduce)` em `styles.css` e fora do gate `if (!prefersReduced)` em `app.js` (exceção deliberada igual à decisão de 22/12 para o bolo 3D). Demais animações continuam respeitando `reduced-motion`. | ✅ Com `Emulation.setEmulatedMedia(prefers-reduced-motion: reduce)` ativo (`reducedMotion: true`): `display: "block"`, `1265×332`, **`2769` pixels ativos**, `progWidth: "100%"` (`r3-e-footer-fireworks.png`). |

### Regressão & Lighthouse (3 medições seguidas — `task-445`)
- **Regressão:** `verify-build.mjs` `68/68` assets OK, `246/246` chaves i18n (`PT=124 EN=124 ES=124`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido, **`0`** hits de `vela/candle/flamemesh`, **`0`** hits de `pérola/pearl/perlas`, **`0`** hits de `brownie`, **`0`** erros JS e **`0`** HTTP 4xx/5xx na URL pública.
- **Lighthouse Mobile (3/3 ≥ 90):** **`91`** (`TBT 180 ms`, `CLS 0.074`, `515 KiB`) · **`91`** (`TBT 170 ms`, `CLS 0.074`, `515 KiB`) · **`94`** (`TBT 170 ms`, `CLS 0.038`, `515 KiB`) — `A11y/BP/SEO: 100/100/100` em todas.
- **Lighthouse Desktop (3/3 = 100):** **`100`** (`TBT 0 ms`, `CLS 0.004`, `454 KiB`) · **`100`** (`TBT 0 ms`, `CLS 0.004`, `444 KiB`) · **`100`** (`TBT 0 ms`, `CLS 0.004`, `444 KiB`) — `A11y/BP/SEO: 100/100/100` em todas.

### Prints salvos localmente (`round3-live-proofs/`)
- `r3-a-header-top.png` (header fixo 2 linhas no topo)
- `r3-b-header-scrolled.png` (header fixo após `scrollY = 760` + `#prog` acima)
- `r3-c-closeup-hat.png` (close 2× do gorro encaixado no logo)
- `r3-d-hover-row03.png` (hover real na linha `03` com foto visível ao lado do cursor)
- `r3-e-footer-fireworks.png` (fogos `#fw` ativos com `prefers-reduced-motion: reduce` forçado)
- `r3-f-mobile-header.png` (header mobile `390×844` limpo e sem sobreposição)

---

## 8. Rodada 4 — 6 Correções Estruturais e de Conversão (2026-12-23)

Aplicada localmente em `magic-bakery-premium` e publicada **somente** na prévia temporária `magic-bakery-preview` (commit **`9a6a8b9`** · `app.min.js?v=d241c072` · `sw.js` `mb-d241c072`). Repositório oficial `magic-bakery-landing-page` permanece **100% intocado** (`a8e3f8e`).

### Checklist item a item (validado diretamente na URL pública `https://hamiltontrindadejunior.github.io/magic-bakery-preview/?nocache=9a6a8b9`)

| # | Item | Implementação | Evidência CDP / Teste ao vivo |
|---|---|---|---|
| 1 | Header fixo travado de verdade | Removido `overflow-x: clip` de `html` (mantido apenas em `main`), removido `backdrop-filter` do `<header>` (evita drift de compositing no Chrome/Windows), e travado `position: fixed !important; top: 0 !important; left: 0 !important; right: 0 !important; width: 100% !important; height: var(--header-h) !important; min-height/max-height: var(--header-h) !important; transform: none !important; transition: none !important; z-index: 60 !important;` (`136px` desktop / `132px` mobile). `#prog` acima (`z-index: 120`). `sw.js` atualizado para `mb-d241c072`. | ✅ **Desktop `0 → 1500 → 0`:** `at0 { top: 0, height: 136, transform: "none" }` · `at1500 { top: 0, height: 136, transform: "none", progW: "12.69%" }` · `back0 { top: 0, height: 136, transform: "none" }` (`r4-a-header-scrolled.png`). **Mobile `390×844` `0 → 1500`:** `top: 0, height: 132` em ambos (`r4-g-mobile-header.png`). |
| 2 | Contador real `30+` (sem timer, `+1` por clique) | Base alterada de `1248` para **`30`** (`"30+"`) e rótulo para **`pedidos entregues`** (EN: `orders delivered` · ES: `pedidos entregados`). Removidos `baseYearMs`, `cakesPerDay`, `incrementIntervalMs` e `setInterval`. Sobe **+1 somente** ao clicar num CTA real de encomenda (`wa.me/554195930627`, `instagram.com/magiiic_bakery`, `[data-quick-add]`, `[data-add-prod]`, `#btnSendOrderWa` válido, `#budgetForm` válido — créditos do autor `5511993461802`/`hamiltontrindade` excluídos), com animação `.tick` e persistência em `localStorage` (`mb-order-clicks-v1`). | ✅ Inicial: `"30+"` / `"pedidos entregues"`; após `1500 ms`: `"30+"` (sem subida por tempo); após clique em CTA `[data-quick-add]`: **`"31+"`** (`localStorage = "1"`); após reload: **`"31+"`** (`r4-b-counter-30.png`). |
| 3 | Retirar `"Monte seu Bolo"` e arquivar código | Seção `<section id="configurador">`, link do menu, `.hero-stage-cta`, CSS, dados `cakeConfig` e `three.min.js` removidos da página e do `sw.js`. CTA primário do Hero redirecionado para `#pedido` (`Fazer minha encomenda` / `Place my order` / `Hacer mi pedido`). `manifest.json` shortcut atualizado para `./#portfolio`. **Código completo arquivado fora da árvore publicada em `ponte/arquivado/configurador-3d/`** (`configurador.html`, `cake-3d.js`, `configurador.css`, `cake-config-data.js`, `README.md`). | ✅ `cfgCount: 0` no DOM, `THREE.JS REQUESTS: 0 []` na rede, `app.min.js` caiu de `100.9 KB → 86.0 KB` e `three.min.js` deixou de ser pré-carregado/requisitado. |
| 4 | Portfólio: remover story `"Bastidores"` | Story `bastidores` removido completamente de `MAGIC_DATA.stories` em `assets/data.js`. | ✅ `0` círculos/stories de Bastidores no DOM (`r4-c-portfolio-2cats.png`). |
| 5 | Portfólio: 2 categorias unificadas e renomeadas | `Casamentos` + `Aniversários` unificados em **`Eventos comemorativos (festas)`** (4 slides únicos sem repetição) e `Chocotones` renomeado para **`Sazonais`** (3 slides). Trilíngue completo em PT/EN/ES. | ✅ **PT:** `["Eventos comemorativos (festas)", "Sazonais"]` · **EN:** `["Celebration events (parties)", "Seasonal"]` · **ES:** `["Eventos conmemorativos (fiestas)", "De temporada"]` (`r4-c-portfolio-2cats.png`). |
| 6 | `"Acompanhe as fornadas"`: QR Code local | As 3 fotos antigas de `#instagram` (`.gal`) foram substituídas por QR Code local nítido (`assets/qr-instagram.svg` `1.5 KB` + `assets/qr-instagram.png` `3.8 KB`, `600×600`, `margin: 4`, borda dourada), URL limpa **`https://www.instagram.com/magiiic_bakery`**, `@magiiic_bakery` visível e botão `.btn-ig` **`Abrir no Instagram`** (trilíngue). | ✅ `oldGalCount: 0`, `complete: true`, `600×600`, **QR PNG publicado decodificado ao vivo via `sharp` + `jsqr` → `https://www.instagram.com/magiiic_bakery`** (`r4-d-instagram-qr.png`). |
| Extra | Fix `initMotion()` | Corrigido bug onde `ensureEntries()` era chamado dentro do callback do `IntersectionObserver` em vez de `entries`, restaurando o `.reveal` instantâneo ao rolar. | ✅ Validado no bundle `d241c072`. |

> **Nota honesta sobre o contador (`Item 2`):** como o site é 100% estático (GitHub Pages, sem backend nem banco de dados), os cliques que somam `+1` a partir da base real `30+` são persistidos no **`localStorage` local de cada visitante** — não compartilham contagem global entre dispositivos diferentes.

### Ganho de Performance & Lighthouse (3 medições seguidas — `round2-3x.json` após remoção do configurador 3D / `three.min.js`)

| Medição | Mobile Perf | Mob A11y/BP/SEO | Mob FCP / LCP | Mob TBT | Mob CLS | Mob Payload | Desktop Perf | Desk A11y/BP/SEO | Desk FCP / LCP | Desk TBT | Desk CLS | Desk Payload |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Rodada 3 (média)** | `91–94` | `100/100/100` | `~2.2 s` | `170–180 ms` | `0.038–0.074` | `515 KiB` | `100` | `100/100/100` | `0.4 s / 0.5 s` | `0 ms` | `0.004` | `444–454 KiB` |
| **Rodada 4 #1** | **`95`** | `100/100/100` | `1.9 s / 1.9 s` | `140 ms` | `0.075` | **`492 KiB`** | **`100`** | `100/100/100` | `0.4 s / 0.5 s` | `10 ms` | **`0.003`** | `536 KiB` |
| **Rodada 4 #2** | **`92`** | `100/100/100` | `2.1 s / 2.1 s` | `180 ms` | `0.092` | **`491 KiB`** | **`100`** | `100/100/100` | `0.4 s / 0.5 s` | `0 ms` | **`0.003`** | `536 KiB` |
| **Rodada 4 #3** | **`92`** | `100/100/100` | `2.1 s / 2.1 s` | `170 ms` | `0.092` | **`491 KiB`** | **`100`** | `100/100/100` | `0.4 s / 0.5 s` | `10 ms` | **`0.003`** | `536 KiB` |

- **Ganho concreto da retirada do configurador 3D / `three.min.js`:** `app.min.js` caiu **`100.9 KB → 86.0 KB`** (−14,8%), payload inicial mobile caiu **`515 KiB → 491 KiB`** (−24 KiB), zero requisições a `three.min.js` (antes carregava ~600 KB ao rolar até o configurador) e CLS desktop caiu para **`0.003`**.

### Regressões & Build (`verify-build.mjs` + busca + CDP ao vivo)
- **`verify-build.mjs`:** `69/69` assets OK (`0` faltando), `0` violações WhatsApp, `231/231` chaves i18n (`missing EN: []`, `missing ES: []`), `UI dict parity: PT=105 EN=105 ES=105`, `3/3` avaliações, tema de Natal mantido.
- **Buscas de segurança:** `vela/candle/flamemesh` = **`0`**, `pérola/pearl/perlas` = **`0`**, `brownie` = **`0`**, `three.min.js` = **`0`**, `cfgCanvas` = **`0`**, `Bastidores` (stories) = **`0`**, `"PT-BR"` visível = **`0`**.
- **Regressões visuais/funcionais ao vivo:**
  - Gorro no logo do header inteiro e encaixado sem vão/corte (`r4-e-closeup-hat.png`).
  - Header 2 linhas, pílula **`BR`**, mobile `390×844` em 1 fileira limpa (`r4-g-mobile-header.png`).
  - Índice do Cardápio hover linha `03`: `hasShow: true, opacity: "1"`, `panetone-gotas-pro-480.avif` (`complete: true, natW: 480`) (`r4-f-hover-row03.png`).
  - Fogos `#fw` com `prefers-reduced-motion: reduce` ativo: `display: "block"`, **`2411` pixels ativos**, `progW: "100%"`.
  - **Console errors:** `0` · **HTTP 4xx/5xx:** `0` · **Three.js requests:** `0`.

### Prints salvos localmente (`round4-live-proofs/`)
- `r4-a-header-scrolled.png` (header fixo travado em `scrollY = 1500` + `#prog`)
- `r4-b-counter-30.png` (contador em `30+ PEDIDOS ENTREGUES`)
- `r4-c-portfolio-2cats.png` (portfólio com exatamente 2 categorias)
- `r4-d-instagram-qr.png` (seção das fornadas com QR Code `@magiiic_bakery`)
- `r4-e-closeup-hat.png` (close 2× do gorro assentado no logo)
- `r4-f-hover-row03.png` (regressão hover linha `03` do Índice)
- `r4-g-mobile-header.png` (header mobile `390×844` travado após `scrollY = 1500`)

---

## 9. Rodada 5 — Ajuste Final (4 itens, 2026-12-23)

Aplicada localmente em `magic-bakery-premium` e publicada **somente** na prévia temporária `magic-bakery-preview` (commit **`1bff490`** · `app.min.js?v=d6c1bf8f` · `sw.js` `mb-d6c1bf8f`). Repositório oficial `magic-bakery-landing-page` permanece **100% intocado** (`a8e3f8e`).

### Checklist item a item (validado diretamente na URL pública `https://hamiltontrindadejunior.github.io/magic-bakery-preview/?nocache=1bff490`)

| # | Item | Implementação | Evidência CDP / Teste ao vivo |
|---|---|---|---|
| 1 | Moldura temática de forno no QR Code (`#instagram`) | Estrutura CSS pura (`.oven-unit`, `.oven-panel` com 3 botões giratórios dourados, 5 frestas de ventilação e luz-piloto âmbar, `.oven-door`, puxador horizontal dourado `.oven-handle`, pés `.oven-feet` e janela `.oven-window` branca pura), estilizada nos **temas claro e escuro** sem nada sobre os módulos ou sobre a *quiet zone*. `@magiiic_bakery` e `.btn-ig` `"Abrir no Instagram"` mantidos abaixo. `role="group"` preserva o `alt` acessível do QR. | ✅ `hasKnobs: 3`, `hasHandle: true`, **QR PNG publicado decodificado (`HTTP 200`)** → `https://www.instagram.com/magiiic_bakery`, **e QR extraído diretamente do print renderizado da janela do forno (`270×270`)** decodificado via `sharp` + `jsqr` → **`https://www.instagram.com/magiiic_bakery`** (`r5-a-fornadas-oven-dark.png`, `r5-b-fornadas-oven-light.png`). |
| 2 | Portfólio: tirar `"(festas)"` | `MAGIC_DATA.stories[0].title` atualizado nos 3 idiomas: PT **`Eventos comemorativos`**, EN **`Celebration events`**, ES **`Eventos conmemorativos`**. | ✅ **PT:** `["Eventos comemorativos", "Sazonais"]` · **EN:** `["Celebration events", "Seasonal"]` · **ES:** `["Eventos conmemorativos", "De temporada"]` · `Select-String`: **`0`** hits de `(festas)`, `(parties)` ou `(fiestas)` (`r5-c-portfolio-eventos.png`). |
| 3 | Remover barra flutuante inferior (`.sticky`) | Removido bloco `<div class="sticky">` do HTML, CSS correspondente e referências `#btnMusicSticky` / `#stickyCartCount` / `#stickyCartLink` em `app.js` (desktop e mobile). `footer`, `.chat-fab` e `.pwa-banner` reajustados (`bottom: 20px` / `padding-bottom: 48px`). CTAs internos das seções mantidos intactos; header segue como barra única de ações. | ✅ `stickyCount: 0` no desktop e mobile (`r5-d-scrolled-no-sticky.png`, `r5-f-mobile-oven.png`). |
| 4 | Stories: texto do botão mais curto | `storyCta` atualizado nos 3 idiomas e no HTML inicial: PT **`Quero encomendar`**, EN **`Order now`**, ES **`Quiero encargar`**. Mesmo destino WhatsApp (`554195930627`) e continua somando `+1` no contador `30+`. | ✅ Story aberto exibindo `"Eventos comemorativos"` e `"Quero encomendar"`; clique (interceptado para não sair da aba) subiu o contador **`30+ → 31+`** (`localStorage = "1"`) (`r5-e-story-open-cta.png`). |

### Lighthouse 3 medições seguidas (pós-Rodada 5 — `http://127.0.0.1:8787/`)

| Medição | Mobile Perf | Mob A11y/BP/SEO | Mob FCP / LCP | Mob TBT | Mob CLS | Mob Payload | Desktop Perf | Desk A11y/BP/SEO | Desk FCP / LCP | Desk TBT | Desk CLS | Desk Payload |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **#1** | **`96`** | `100/100/100` | `1.9 s / 1.9 s` | `140 ms` | `0.074` | `492 KiB` | **`100`** | `100/100/100` | `0.4 s / 0.5 s` | `0 ms` | `0.003` | `536 KiB` |
| **#2** | **`92`** | `100/100/100` | `2.1 s / 2.1 s` | `180 ms` | `0.089` | `491 KiB` | **`100`** | `100/100/100` | `0.4 s / 0.5 s` | `0 ms` | `0.003` | `536 KiB` |
| **#3** | **`95`** | `100/100/100` | `1.9 s / 1.9 s` | `140 ms` | `0.074` | `492 KiB` | **`100`** | `100/100/100` | `0.4 s / 0.5 s` | `0 ms` | `0.003` | `537 KiB` |

### Regressões & Build (`verify-build.mjs` + busca + CDP ao vivo)
- **`verify-build.mjs`:** `69/69` assets OK (`0` faltando), `0` violações WhatsApp, `227/227` chaves i18n (`missing EN: []`, `missing ES: []`), `UI dict parity: PT=105 EN=105 ES=105`, `3/3` avaliações, tema de Natal mantido, `app.min.js`: **`85.7 KB`**.
- **Buscas:** **`0`** hits de `(festas)/(parties)/(fiestas)`, `Quero encomendar parecido`, `class="sticky"`, `btnMusicSticky`, `stickyCartLink`, `vela/candle/flamemesh`, `pérola/pearl/perlas`, `brownie`, `three.min.js`.
- **Regressões ao vivo:** header fixo `top: 0` (`136px` desktop / `132px` mobile), gorro encaixado sem corte, pílula `BR`, `#prog` acima do header, hover linha `03` (`hasShow: true`, `opacity: "1"`), fogos `#fw` ativos com `prefers-reduced-motion: reduce` (`2903` pixels), **`0`** erros JS, **`0`** HTTP 4xx/5xx, **`0`** requests a `three.min.js`.

### Prints salvos localmente (`round5-live-proofs/`)
- `r5-a-fornadas-oven-dark.png` (seção fornadas com moldura de forno — tema escuro)
- `r5-b-fornadas-oven-light.png` (seção fornadas com moldura de forno — tema claro)
- `r5-c-portfolio-eventos.png` (Portfólio mostrando `"Eventos comemorativos"` e `"Sazonais"`)
- `r5-d-scrolled-no-sticky.png` (página rolada com header fixo e sem barra inferior)
- `r5-e-story-open-cta.png` (story aberto com título `"Eventos comemorativos"` e botão `"Quero encomendar"`)
- `r5-f-mobile-oven.png` (mobile `390×844` — header fixo e rodapé limpo sem barra inferior; capturou `#sobre` por redimensionamento com `content-visibility: auto`)

### Microajuste pós-revisão (commit `744b305`, `app.min.js?v=7998b513`, `sw.js` `mb-7998b513`)
- Adicionado `data-i18n-aria="vtexAria"` na faixa `.video-texture-band` (`data.js` + `build-html.mjs`). `verify-build.mjs`: `228/228` chaves HTML (`PT=106/EN=106/ES=106`).
- Testado ao vivo em `https://hamiltontrindadejunior.github.io/magic-bakery-preview/?nocache=744b305`: `pt-BR` → `"Bastidores da cozinha"` · `en` → `"Behind the scenes in the kitchen"` · `es` → `"Detrás de cámaras en la cocina"` · ciclo `pt-BR` → `"Bastidores da cozinha"`. Oficial `main` intocado em `a8e3f8e`.

---

## 10. Microajuste: Espanhol Latino (`es-419`) = Dólar (`USD`) (2026-12-24)

Publicado **somente** na prévia temporária `magic-bakery-preview` (commit **`082f7d2`** · `app.min.js?v=f297e515` · `sw.js` `mb-f297e515`). Oficial `magic-bakery-landing-page` (`main`) **intocado** em **`a8e3f8e`**.

### Antes / Depois — `MAGIC_DATA.currency.es` (`assets/data.js`)
- **Antes:** `{ code: 'EUR', locale: 'es-ES', symbol: '€', rate: 0.16, note: 'Conversión aproximada a EUR — el pago final se confirma en BRL (R$) por WhatsApp.' }`
- **Depois:** `{ code: 'USD', locale: 'es-419', symbol: 'US$', rate: 0.175, note: 'Conversión aproximada a USD — el pago final se confirma en BRL (R$) por WhatsApp.' }`
- `fmtMoney()` (`assets/app.js`): em `es`, formata o número via `Intl.NumberFormat('es-419', ...)` prefixado explicitamente com **`US$ `** (evita ambiguidade com pesos `$` e garante exibição literal `US$` igual ao pedido). PT (`R$`) e EN (`$`, `en-US`, `0.175`) intocados.
- `assets/adendo2.js`: locale do contador atualizado de `es-ES` → `es-419`.

### Varredura `€` / `EUR` / `euro` / `es-ES` (incluindo `app.min.js`, `index.html` e i18n)
- **`€`:** `0` ocorrências · **`EUR`:** `0` · **`euro`:** `0` · **`es-ES`:** `0` · **`móvil`/`movil`:** `0`.

### Espanhol latino (`vtexAria` + resíduos peninsulares encontrados)
- `vtexAria` (ES): `"Detrás de cámaras en la cocina"` → **`"Entre bastidores de la cocina"`** (PT e EN intocados).
- **Resíduos peninsulares encontrados e corrigidos em `assets/data.js`:**
  - `idxListSub`: `"o toca en el móvil."` → **`"o toca en el celular."`**
  - `igQrHint`: `"cámara de tu móvil"` → **`"cámara de tu celular"`**
- Demais textos principais em `assets/i18n-orig.js`: sem resíduos peninsulares óbvios (`vosotros`, `ordenador`, `coche`, `zumo`, `aparcamiento` = `0`); já utilizam termos latinos/neutros (`pasteles`, `chispas`, `Video`, `celular`).

### Teste ao vivo na URL pública (`?nocache=082f7d2`)
- **Card / Catálogo (ES):** `"desde US$ 3"` · `"80 g · desde US$ 19"` · `"unidad · desde US$ 15"` · `"unidad · desde US$ 15"` (taxa `0.175`).
- **Carrinho (ES):** `"unidad · desde · US$ 15"` · `"80 g · desde · US$ 19"`.
- **Total do pedido (ES):** **`"US$ 34"`** (mesmo valor do EN `$34` para `R$ 195 × 0.175 = 34.125`).
- **Nota (ES):** `"Conversión aproximada a USD — el pago final se confirma en BRL (R$) por WhatsApp."` · `anyEuroInBody: false`.
- **`vtexAria` (ES):** `"Entre bastidores de la cocina"` · **`verify-build.mjs`:** `69/69` assets OK, `228/228` chaves HTML (`PT=106 EN=106 ES=106`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido.

---

## 11. Microajuste: Inglês (`en`) também com prefixo literal `"US$ "` (2026-12-24)

Publicado **somente** na prévia temporária `magic-bakery-preview` (commit **`00b0e2c`** · `app.min.js?v=60a3c7bd` · `sw.js` `mb-60a3c7bd`). Oficial `magic-bakery-landing-page` (`main`) **intocado** em **`a8e3f8e`**.

- **Antes / Depois (`fmtMoney()` em `assets/app.js`):**
  - **Antes:** `if (currentLang === 'es')` exibia `US$ ` apenas em ES; em EN caía no `Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })` e exibia só `$34`.
  - **Depois:** `if (currentLang === 'es' || currentLang === 'en')` exibe **`c.symbol + ' ' + Intl.NumberFormat(c.locale, ...)`** → **`US$ 34`** em EN e ES (mesma taxa `0.175`); PT continua `R$`. Configurador arquivado não foi reativado.
- **Varredura `"$ sozinho em EN"`:**
  - `assets/i18n-orig.js`: **`0`** preços com `$` sozinho (`/(?<!R|US)\$\s*\d/g`).
  - Página renderizada ao vivo em modo EN (`document.body.innerText`): **`standaloneDollarMatches: 0`**.
- **Teste ao vivo na URL pública (`?nocache=00b0e2c`):**
  - **EN:** catálogo `"from US$ 3"` · `"80 g · from US$ 19"` · `"each · from US$ 15"` | carrinho `"each · from · US$ 15"` / `"80 g · from · US$ 19"` | total **`"US$ 34"`**.
  - **ES:** catálogo `"desde US$ 3"` · `"80 g · desde US$ 19"` · `"unidad · desde US$ 15"` | total **`"US$ 34"`** (valores idênticos ao EN).
  - **PT:** `"R$ 18,00"` · `"R$ 85,00"` · `"R$ 195,00"` (intocados).
  - **`verify-build.mjs`:** `69/69` assets OK, `228/228` chaves HTML (`PT=106 EN=106 ES=106`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido.

---

## 12. Correção: Preços Dinâmicos no Índice do Cardápio e nos 4 Cards (2026-12-24)

Publicado **somente** na prévia temporária `magic-bakery-preview` (commit **`831c8de`** · `app.min.js?v=74271c4e` · `sw.js` `mb-74271c4e`). Oficial `magic-bakery-landing-page` (`main`) **intocado** em **`a8e3f8e`**. Lightbox e stories não foram alterados.

### Antes / Depois
- **`index.html` (`build-html.mjs`):** os 4 cards (`.price-note`) e as 4 linhas do Índice (`.idx-price`) deixaram de usar `data-i18n="card3Price|card4Price|priceFrom"` fixos e passaram a usar **`data-price-id="bolo-torta|doces-chocolates|panetone-gotas|panetone-cobertura"`** (mantendo o texto PT inicial para SSR/CLS = 0).
- **`assets/i18n-orig.js` (chaves EN/ES sem `R$` fixo):**
  - `priceFrom`: `"From R$ 85"` → **`"From {price}"`** (EN) · `"Desde R$ 85"` → **`"Desde {price}"`** (ES)
  - `card3Price`: `"From R$ 18"` → **`"From {price}"`** (EN) · `"Desde R$ 18"` → **`"Desde {price}"`** (ES)
  - `card4Price`: `"From R$ 110 · 80 g"` → **`"From {price} · 80 g"`** (EN) · `"Desde R$ 110 · 80 g"` → **`"Desde {price} · 80 g"`** (ES)
- **`assets/app.js`:** criada `renderProductPrices()` lendo `MAGIC_DATA.products` + `fmtMoney()`, chamada em `applyLang()` (troca instantânea sem reload) e em `hydrateWidgets()`.

### Lista classificada completa da varredura `"R$"` (antes da correção → situação atual)

| Arquivo / Linha | Ocorrência | Classe | Ação / Situação |
|---|---|---|---|
| `index.html:300,313,332,345` | `.price-note` dos 4 cards | (a) Preço exibido | ✅ Dinâmico via `data-price-id` + `renderProductPrices()` (PT mantém `R$` inicial). |
| `index.html:364,370,376,382` | `.idx-price` das 4 linhas do Índice | (a) Preço exibido | ✅ Dinâmico via `data-price-id` + `renderProductPrices()` (PT mantém `R$` inicial). |
| `i18n-orig.js:27,35,39` (EN) | `priceFrom`, `card3Price`, `card4Price` | (a) Preço exibido | ✅ Removido `R$` estático (`From {price}` / `From {price} · 80 g`). |
| `i18n-orig.js:147,155,159` (ES) | `priceFrom`, `card3Price`, `card4Price` | (a) Preço exibido | ✅ Removido `R$` estático (`Desde {price}` / `Desde {price} · 80 g`). |
| `index.html:507,509` | `#totSubtotal` / `#totGrand` (`R$ 0,00` inicial) | (a) Preço exibido | ✅ Já sobrescrito dinamicamente por `renderCart()` via `fmtMoney()`. |
| `data.js:14` | `currency.pt.symbol: 'R$'` | (b) Legítimo (moeda oficial PT) | Mantido. |
| `data.js:15` | `currency.en.note`: `...confirmed in BRL (R$) on WhatsApp.` | (b) Legítimo (nota de conversão) | Mantido. |
| `data.js:16` | `currency.es.note`: `...se confirma en BRL (R$) por WhatsApp.` | (b) Legítimo (nota de conversão) | Mantido. |
| `data.js:11,12,95` | Comentários internos JS | (b) Interno (não exibido) | Mantido. |

- **`Static R$ in i18n-orig.js: 0`**.

### Testes ao vivo na URL pública (`?nocache=idx-dyn-74271c4e`)
- **Índice + Cards em PT (`pt-BR`):** `A partir de R$ 18` · `A partir de R$ 110 · 80 g` · `A partir de R$ 85` · `A partir de R$ 85` (`idx-pt.png`).
- **Índice + Cards em EN (`en`, taxa `0.175`):** **`From US$ 3`** · **`From US$ 19 · 80 g`** · **`From US$ 15`** · **`From US$ 15`** (`idx-en.png`).
- **Índice + Cards em ES (`es`, taxa `0.175`):** **`Desde US$ 3`** · **`Desde US$ 19 · 80 g`** · **`Desde US$ 15`** · **`Desde US$ 15`** (`idx-es.png`).
- **Ciclo ES → PT sem reload:** voltou exatamente para `A partir de R$ 18 / 110 · 80 g / 85 / 85`.
- **Varredura renderizada de `R$` em EN e ES:** `rsLinesInBody: []` em ambos (fora a nota de conversão legítima `BRL (R$)` em `#currNote`, dentro da seção `#pedido`).
- **Regressão catálogo/carrinho/pedido (1× Panetone Gotas):** PT `R$ 85,00` · EN `US$ 15` · ES `US$ 15`.
- **`verify-build.mjs`:** `69/69` assets OK, `225/225` chaves HTML (`PT=106 EN=106 ES=106`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido.

### Prints salvos localmente (`idx-prices-proofs/`)
- `idx-pt.png` (Índice em PT-BR — `R$`)
- `idx-en.png` (Índice em EN — `US$`)
- `idx-es.png` (Índice em ES — `US$`)

---

## 13. Microajuste: `.toast` unificado abaixo do header fixo (2026-12-24)

Publicado **somente** na prévia temporária `magic-bakery-preview` (commit **`3d71d24`** · `app.min.js?v=7a01834e` · `sw.js` `mb-7a01834e`). Oficial `magic-bakery-landing-page` (`main`) **intocado** em **`a8e3f8e`**.

- **Antes / Depois:**
  - **Antes:** 2 regras `.toast` — uma no CSS crítico (`top: 150px`) e a efetiva em `assets/styles.css` (`top: 84px`), sobrepondo o header fixo (`136px` desktop / `132px` mobile).
  - **Depois:** removida a duplicata do CSS crítico (`build-html.mjs`); regra única em `assets/styles.css` com **`top: calc(var(--header-h) + 16px)`** (`z-index: 180`, animação, duração e textos intocados). `build-html.mjs` agora inclui também `fullMinCss` no hash SHA-256 anti-cache (`7a01834e`).
- **Teste ao vivo (`?nocache=toast-7a01834e`):**
  - `Count of .toast{} rules: 1`.
  - **Desktop `1280×900`:** `headerBottom: 136`, `toastTop: 152`, **`gapPx: 16`**, `zIndex: "180"`, `opacity: "1"` (`toast-desktop-1280.png`).
  - **Mobile `390×844`:** `headerBottom: 132`, `toastTop: 148`, **`gapPx: 16`**, `opacity: "1"` (`toast-mobile-390.png`).
  - **`verify-build.mjs`:** `69/69` assets OK, `225/225` chaves HTML (`PT=106 EN=106 ES=106`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido.

---

## 14. Microajuste: Contraste do `.toast` no Tema Escuro (2026-12-24)

Publicado **somente** na prévia temporária `magic-bakery-preview` (commit **`91a2942`** · `app.min.js?v=9b113b98` · `sw.js` `mb-9b113b98`). Oficial `magic-bakery-landing-page` (`main`) **intocado** em **`a8e3f8e`**.

- **Antes / Depois (`assets/styles.css`):**
  - **Antes:** no tema escuro, `.toast` usava fundo `var(--brown)` (`#F5D9AE`) com texto `#FFF8E7` (contraste baixo).
  - **Depois:** adicionada 1 linha **`[data-theme="dark"] .toast{color:#2A1503}`** — fundo, posição (`calc(var(--header-h) + 16px)`), animação, duração e tema claro intocados.
- **Teste ao vivo (`?nocache=toast-dark-9b113b98`):**
  - **Escuro:** fundo `rgb(245, 217, 174)` (`#F5D9AE`), texto **`rgb(42, 21, 3)` (`#2A1503`)**, `top: 152` (`toast-dark-readable.png`).
  - **Claro (regressão):** fundo `rgb(92, 51, 23)` (`#5C3317`), texto `rgb(255, 248, 231)` (`#FFF8E7`), `top: 152` (`toast-light-regression.png`).
  - **`verify-build.mjs`:** `69/69` assets OK, `225/225` chaves HTML (`PT=106 EN=106 ES=106`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido.

---

## 15. Correção: Resíduos de Português em EN/ES (2026-12-24)

Publicado **somente** na prévia temporária `magic-bakery-preview` (commit **`b584815`** · `app.min.js?v=edb27dec` · `sw.js` `mb-edb27dec`). Oficial `magic-bakery-landing-page` (`main`) **intocado** em **`a8e3f8e`**.

### Varredura geral completa (`index.html` + `assets/app.js` — achou / traduziu / justificou)

| # | String original (PT) | Onde estava | Chave / Ação | EN / ES |
|---|---|---|---|---|
| 1 | `Números da Magic Bakery` | `.kpi-strip` `aria-label` | ✅ `data-i18n-aria="kpiAria"` | `Magic Bakery in numbers` / `Magic Bakery en números` |
| 2 | `Remover` | `.del-btn` (`app.js`) | ✅ `ui().cartRemoveAria` (`aria-label` + `title`) | `Remove` / `Quitar` |
| 3a | `indisponível` | `.cal-day` passado (`app.js`) | ✅ `ui().calUnavail` | `unavailable` / `no disponible` |
| 3b | `Domingo (fechado)` | `.cal-day` domingo (`data.js`) | ✅ `ui().calClosed` (já ligado) | `Sunday (closed)` / `Domingo (cerrado)` |
| 3c | `Lotado` | `.cal-day` lotado (`data.js`) | ✅ `ui().calFull` (EN ajustado de `Booked`) | `Fully booked` / `Completo` |
| 4 | `Navegação principal` | `<nav>` `aria-label` | ✅ `data-i18n-aria="navMainAria"` | `Main navigation` / `Navegación principal` |
| 5 | `Foto 1` .. `Foto 8` | `.folio-thumb` `aria-label` | ✅ `ui().photoLabel + ' ' + (i+1)` em `applyLang()` | `Photo 1..8` / `Foto 1..8` |
| 6 | `Moldura de forno artesanal exibindo o QR Code do Instagram @magiiic_bakery` | `.oven-unit` `aria-label` | ✅ `data-i18n-aria="ovenAria"` | `Handcrafted oven frame displaying the Instagram QR Code of @magiiic_bakery` / `Marco de horno artesanal que muestra el código QR de Instagram de @magiiic_bakery` |
| 7 (extra) | `Guia Mágico de Encomenda` | `#chatPanel` `aria-label` | ✅ `data-i18n-aria="chatTitle"` (reaproveitou chave) | `Magic Order Guide` / `Guía Mágica de Encargo` |
| 8 (extra) | `Resposta` | `#chatInput` `aria-label` | ✅ `data-i18n-aria="chatInputAria"` | `Answer` / `Respuesta` |
| 9 (extra) | `Visualização de foto` | `#lightbox` `aria-label` | ✅ `data-i18n-aria="lbDialogAria"` | `Photo viewer` / `Visor de fotos` |
| 10 (extra) | `Fechar` | `#lbClose` `aria-label` | ✅ `data-i18n-aria="lbCloseAria"` | `Close` / `Cerrar` |
| 11 (extra) | `Destaques da Magic Bakery` | `#storyModal` `aria-label` | ✅ `data-i18n-aria="storiesAria"` (reaproveitou chave) | `Magic Bakery highlights` / `Destacados de Magic Bakery` |
| — | `BR — Traduzir a página para o inglês` / `title` | `#btnLang` | Justificado (já atualizado por `NEXT[lang]` em `applyLang()`) | OK |
| — | `0 — Abrir meu pedido` | `.cart-pill` | Justificado (já atualizado por `ui().cartBadgeAria` em `renderCart()`) | OK |
| — | `Ir para a foto N` | `.car-dot` (`app.js`) | Justificado (já possui `data-i18n-aria="folioGoN"`) | OK |
| — | `dd/mm/aaaa` | `<input type="date">` | Justificado (placeholder nativo do navegador/SO) | OK |
| — | `BRL (R$)` | nota de conversão | Justificado (esclarece moeda real de pagamento) | OK |
| — | Nomes próprios (`Magic Bakery`, `Nicole Müller`, `Nicky`, `Mariana C.`, `Juliana P.`, `Camila R.`, `Hamilton Junior`, `Curitiba`, `RMC`) | diversos | Justificado (nomes próprios) | OK |

### Testes ao vivo (`?nocache=ptres-edb27dec`)
- **EN (`lang="en"`):** `navAria: "Main navigation"`, `kpiAria: "Magic Bakery in numbers"`, `delBtnAria/Title: "Remove"`, `calSampleClosed: "6 — 12/06/2026 (Sunday (closed))"`, `calSamplePast: "1 — 12/01/2026 (unavailable)"`, `calSampleFull: "31 — 12/31/2026 (Fully booked)"`, `thumbArias: ["Photo 1","Photo 2","Photo 3"]`, `ovenAria`, `chatAria`, `chatInputAria`, `lbAria`, `lbCloseAria`, `storyAria` — **`ptResidualArias: []` (`0` resíduos!)**.
- **ES (`lang="es"`):** `delBtnAria/Title: "Quitar"`, `calSampleClosed: "6 — 06/12/2026 (Domingo (cerrado))"`, `calSamplePast: "1 — 01/12/2026 (no disponible)"`, `calSampleFull: "31 — 31/12/2026 (Completo)"`, `thumbArias: ["Foto 1","Foto 2","Foto 3"]`, `vtexAria: "Entre bastidores de la cocina"`, `ovenAria`, `chatAria`, `chatInputAria`, `lbAria`, `lbCloseAria`, `storyAria` — **`0` resíduos de PT** (único match de regex foi o termo espanhol correto `"Entre bastidores de la cocina"`).
- **Volta ES → PT:** `delBtnAria: "Remover"`, `navAria: "Navegação principal"` intactos.
- **`verify-build.mjs`:** `69/69` assets OK, `231/231` chaves HTML (`PT=115 EN=115 ES=115`, `diffEN=[]`, `diffES=[]`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido.

### Prints salvos localmente (`ptres-proofs/`)
- `pedido-en-remove.png` (seção Pedido em EN com item no carrinho e `aria-label`/`title="Remove"` + calendário em EN)
- `pedido-es-quitar.png` (seção Pedido em ES com item no carrinho e `aria-label`/`title="Quitar"` + calendário em ES)

---

## 16. Bateria Completa de Testes — Somente Leitura (2026-12-24)

- **Alvo:** prévia publicada **`https://hamiltontrindadejunior.github.io/magic-bakery-preview/`** (commit **`b584815`**, `app.min.js?v=edb27dec`, `sw.js` `mb-edb27dec`).
- **Oficial:** `magic-bakery-landing-page` (`main`) **confirmado intocado em `a8e3f8e`**.
- **Regra cumprida:** **nenhuma correção de código realizada** nesta missão — apenas teste, evidência e relatório.

### Área 1 — Funcional (Chrome real na URL pública)

| Item | Resultado | Evidência |
|---|---|---|
| 1a. Pedido do zero (2 itens, alterar qtd, remover 1, CEP válido/inválido, subtotal/taxa/total) | **PASSA** | 1× Panetone (`R$ 85`) + 1× Doces (`R$ 110`), `+1` Panetone (`2× = R$ 170`), +1× Bolo (`R$ 18`), remove Doces → subtotal **`R$ 188,00`**. CEP `123` → `"Digite um CEP válido com 8 dígitos."`; CEP `99999-999` → `"CEP não encontrado..."`; CEP `80010-000` → **`Centro - Curitiba/PR · R$ 12,00`**, total **`R$ 200,00`**. |
| 1b. Datas bloqueadas (domingo, passada, lotadas `24/25/31-12`, `01/01`) e válida livre | **PARCIAL** | Todas corretamente **`disabled: true`**, data válida (`26/12/2026`) selecionável. Ressalva **D3**: `24/12` e `25/12` exibem rótulo `indisponível` (`past`) em vez de `Lotado` (`full`), porque `isPast` vence `isFull` (data de teste = `24/12/2026`, `leadDays: 2`). `31/12` e `01/01` exibem `Lotado`, `06/12` exibe `Domingo (fechado)`. |
| 1c. Finalização → URL WhatsApp (sem enviar) | **PASSA** | Interceptado: `https://wa.me/554195930627?text=Olá, Nicky! ... Nome: Cliente QA ... 2x Panetone Trufado com Gotas — R$ 170,00 · 1x Bolos & Tortas Artesanais — R$ 18,00 · Data: 26/12/2026 · Entrega: Centro - Curitiba/PR (80010-000) — R$ 12,00 · Total estimado: R$ 200,00 · Obs: Sem nozes`. |
| 1d. Contador `30+`, 60 s parado, `+1` por cada CTA, reload (`localStorage`) | **PASSA** | Perfil limpo: **`30+`** → espera real de **`61 s`**: **`30+`** (`noAutoBump60s: true`). Incrementou `+1` em **7/7** CTAs de pedido (Header `30→31`, quick-add Gotas `31→32`, quick-add Doces `32→33`, Card WA `33→34`, Card IG `34→35`, IG QR `35→36`, Story CTA `36→37`); **não subiu** no WA do autor (`5511993461802`: permaneceu `37+`). Após Bolo quick-add (`38+`) + checkout válido (`39+`) e reload → **`39+`** persistido. *(No log bruto `persisted: false` porque o script clicou em mais 2 CTAs após capturar `valBeforeReload: "37+"`.)* |
| 1e. Stories pelos 2 caminhos (círculo vs. grade/lightbox) | **PASSA** | (i) Círculo abre `#storyModal` (`Eventos comemorativos`, CTA `"Quero encomendar"`), avança slide (`Docinhos gourmet...`), fecha com `Esc` (`true`). (ii) Miniatura `[2]` abre `#lightbox` (`3 / 8`, sem botão de pedido por design), avança (`4 / 8`), fecha com `Esc` (`true`). |
| 1f. Índice: hover nas 4 linhas | **PASSA** | `4/4` matches exatos com `show: true` e `natW: 480`: `01 → bolo-chocolate`, `02 → chocolate-dubai`, `03 → panetone-gotas`, `04 → panetone-cobertura`. |
| 1g. Guia 🧁 (5 perguntas), música, PWA e SW | **PARCIAL** | **Guia:** 5 etapas concluídas (`11` bolhas, gera `wa.me/554195930627` com resumo); ver **D1** (`Esc` não fecha). **Música:** play/pause/volume ok (`0.1 → 0.2 / "20%"`, `paused: false → true`, `readyState: 4`, `duration: 21.33s`, `currentTime: 0.81s`, `assets/musica-fundo.ogg`); audibilidade física não testável em headless. **SW/PWA:** `activated`, cache `["mb-edb27dec"]`, botão `"Instalar app"` apareceu em `qa-footer-fireworks.png`; migração real N−1→N em sessão prévia não reproduzida em perfil limpo. |

### Área 2 — Idiomas PT/EN/ES & Moedas

| Item | Resultado | Evidência |
|---|---|---|
| Varredura EN (visíveis, `aria-label`, `title`, `alt`, `placeholder`, stories, pedido, datas, lightbox, chat) | **PASSA** | `ptArias: []`, `ptTitles: []`, `ptAlts: []`, `ptPh: []`, `delBtnAria: "Remove"`, datas `unavailable`/`Sunday (closed)`/`Fully booked`, `stories: ["Celebration events", "Seasonal"]`, `storyCta: "Order now"`. Ressalva **D2** (`href` do WhatsApp no story segue em PT) e **D4** (toast já aberto na troca). |
| Varredura ES (idem) | **PASSA** | `0` resíduos de PT (apenas cognatos espanhóis legítimos como `"Entre bastidores de la cocina"`, `"Foto anterior"`, `"Modo claro"`). `delBtnAria: "Quitar"`, datas `no disponible`/`Domingo (cerrado)`/`Completo`, `stories: ["Eventos conmemorativos", "De temporada"]`, `storyCta: "Quiero encargar"`. Ressalva **D2** e **D4**. |
| Moedas PT (`R$`) · EN (`US$`, sem `$` sozinho, sem `R$`) · ES (`US$`, `es-419`, sem `€/EUR`, sem `R$` fora da nota), taxa `0.175` | **PASSA** | **PT:** cards/Índice `R$ 18 / 110 · 80 g / 85 / 85`, catálogo `R$ 18,00 / 110,00 / 85,00`, total `R$ 195,00`. **EN:** cards/Índice **`From US$ 3 / US$ 19 · 80 g / US$ 15 / US$ 15`**, catálogo `US$ 3 / 19 / 15`, carrinho `US$ 15 / 19`, total **`US$ 34`**, `standaloneDollar: 0`, `rsMatchesInBody: []`, nota `BRL (R$)`. **ES:** **`Desde US$ 3 / US$ 19 · 80 g / US$ 15 / US$ 15`**, total **`US$ 34`**, `eurMatches: 0`, `standaloneDollar: 0`, `rsMatchesInBody: []`, nota `BRL (R$)`. |

### Área 3 — Visual / Responsivo (6 viewports, claro & escuro)

| Viewport | `headerTop` (`0 → 1500`) | `headerH` | Overflow-X | Resultado | Print |
|---|---|---|---|---|---|
| `360×740` | `0 → 0` | `132 → 132` | `false` (`360/360`) | **PASSA** | `vp-360x740-light.png`, `vp-360x740-dark.png` |
| `390×844` | `0 → 0` | `132 → 132` | `false` (`390/390`) | **PASSA** | `vp-390x844-light.png`, `vp-390x844-dark.png` |
| `768×1024` | `0 → 0` | `136 → 136` | `false` (`768/768`) | **PASSA** | `vp-768x1024-dark.png` |
| `1366×768` | `0 → 0` | `136 → 136` | `false` (`1351/1366`) | **PASSA** | `vp-1366x768-light.png`, `vp-1366x768-dark.png` |
| `1920×1080` | `0 → 0` | `136 → 136` | `false` (`1905/1920`) | **PASSA** | `vp-1920x1080-dark.png` |
| `3440×1440` | `0 → 0` | `136 → 136` | `false` (`3425/3440`) | **PASSA** | `vp-3440x1440-dark.png` |

- Gorro assentado no logo, luzes penduradas na borda do header, forno nos 2 temas, cards idênticos (`[685, 685, 685, 685]`), toast abaixo do header e legível nos 2 temas, fogos no rodapé (`2517` px ativos em `qa-footer-fireworks.png`), `brokenImgs: 0`. Ressalva cosmética **D5** (emoji do `#stTopper`).

### Área 4 — Performance (Lighthouse 3× na URL pública)

| Medição | Mobile Perf | A11y/BP/SEO | FCP / LCP | TBT | CLS | Payload | Desktop Perf | A11y/BP/SEO | FCP / LCP | TBT | CLS | Payload |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **#1** | **`98`** | `100/100/100` | `1.4 s / 1.4 s` | `30 ms` | `0.092` | **`334 KiB`** | **`100`** | `100/100/100` | `0.4 s / 0.6 s` | `0 ms` | `0.003` | **`380 KiB`** |
| **#2** | **`98`** | `100/100/100` | `1.3 s / 1.3 s` | `20 ms` | `0.092` | **`334 KiB`** | **`100`** | `100/100/100` | `0.4 s / 0.7 s` | `0 ms` | `0.003` | **`380 KiB`** |
| **#3** | **`98`** | `100/100/100` | `1.4 s / 1.4 s` | `20 ms` | `0.092` | **`334 KiB`** | **`100`** | `100/100/100` | `0.4 s / 0.6 s` | `0 ms` | `0.003` | **`380 KiB`** |

- **Top 5 recursos mais pesados (Mobile #1):** `panetone-cobertura-pro-800.webp` (`72.1 KB`) · `bolo-chocolate-pro-800.avif` (`71.0 KB`) · `Nunito woff2` (`38.3 KB`) · `Fraunces woff2` (`34.7 KB`) · `index.html` (`30.6 KB` comprimido).
- **Top 5 (Desktop #1):** `panetone-cobertura-pro-800.webp` (`72.1 KB`) · `panetone-gotas-pro-800.avif` (`47.2 KB`) · `panetone-cobertura-pro-800.avif` (`46.1 KB`) · `Nunito woff2` (`38.3 KB`) · `Fraunces woff2` (`34.7 KB`).

### Área 5 — Acessibilidade (WCAG 2.2 AA)

| Item | Resultado | Evidência |
|---|---|---|
| Contraste tema claro | **PASSA** | `h1`: **`10.22:1`** · `lead`: **`6.80:1`** · `toast` (`#FFF8E7` / `#5C3317`): **`10.22:1`**. |
| Contraste tema escuro | **PASSA** | `h1`: **`13.57:1`** · `lead`: **`11.30:1`** · `toast` (`#2A1503` / `#F5D9AE`): **`12.77:1`**. |
| Teclado (`Esc` fecha modais) | **PARCIAL** | Stories: ✅ `Esc` fecha · Lightbox: ✅ `Esc` fecha · Chat (`#chatPanel`): ❌ **D1** (`Esc` não fecha). |
| `prefers-reduced-motion: reduce` | **PASSA** | `snowDisplay: "none"`, `marqueeAnim: "none"`, `revealOpacity: "1"`, exceção `#fw`: `display: "block"` (`2517` px ativos). |
| Lighthouse Accessibility | **PASSA** | `100/100` em 6/6 medições (3 mobile + 3 desktop). |

### Área 6 — Técnico / SEO / Segurança

| Item | Resultado | Evidência |
|---|---|---|
| `verify-build.mjs` + paridade PT/EN/ES | **PASSA** | `69/69` assets OK, `231/231` chaves HTML, `PT=115 EN=115 ES=115` (`diffEN=[]`, `diffES=[]`). |
| Arquivos raiz e mídia HTTP `200` | **PASSA** | `index`, `manifest.json`, `sw.js`, `robots.txt`, `sitemap.xml`, `qr-instagram.png/svg`, `video-cozinha.mp4`, `musica-fundo.mp3` → todos **`200`**. |
| Erros JS / HTTP 4xx-5xx / `three.js` | **PASSA** | `consoleErrors: 0`, `httpErrors: 0`, `threeRequests: 0`. |
| QR Code publicado decodificado (`sharp` + `jsqr`) | **PASSA** | `HTTP 200`, `600×600` → **`https://www.instagram.com/magiiic_bakery`**. |
| Links `wa.me`, `http://`, `noopener`, `alt`, segredos | **PASSA** | `wa.me`: apenas `554195930627` e `5511993461802` · `http://`: `0` · sem `noopener`: `0` · `<img>` sem `alt`: `0` · segredos: `0`. |

### Área 7 — Regressão (checklist sim/não)
- Selo inferior fora da foto e logo superior mantido: **SIM** (`bottomSealRemoved: true`, `topHeroLogoKept: true`)
- Gorro inteiro e encaixado: **SIM**
- `0` vela mágica / pérolas douradas / brownie / three.js: **SIM** (`threeRequests: 0`)
- Cards proporcionais e `.btn-ig`: **SIM** (`4` cards de `685px`, `4` `.btn-ig`)
- Adesivo inteiro na foto do presente: **SIM** (rodada 1/3 mantida)
- Efeito de scroll do clone: **SIM**
- Barra de progresso acima do header: **SIM** (`progressBarAbove: true`)
- Pílula `"BR"`: **SIM** (`langPillBR: true`)
- Configurador 3D fora do ar e arquivado: **SIM** (`configuratorRemoved: true`, em `ponte/arquivado/configurador-3d/`)
- Story Bastidores fora: **SIM**
- Categorias `"Eventos comemorativos"` / `"Sazonais"`: **SIM**
- Contador `30+` por clique: **SIM**
- Barra flutuante inferior fora: **SIM** (`stickyRemoved: true`)
- `"Quero encomendar"` curto: **SIM**
- Moldura de forno: **SIM** (`ovenPresent: true`)
- Toast `calc` + contraste no escuro: **SIM** (`12.77:1`)

### Área 8 — Dados (`MAGIC_DATA` vs. DOM)
- Preços `data.js` (`18`, `110`, `85`, `85`) = cards = Índice = catálogo = carrinho nos 3 idiomas: **PASSA** (`0` divergências).
- Taxas de entrega (`Centro: 12`) e datas lotadas (`24/25/31-12`, `01/01`) bloqueadas: **PASSA** (ver **D3** sobre rótulo `indisponível` vs. `Lotado` em `24–25/12`).
- Contador base `30`: **PASSA** (`dataBase: 30`).
- Moedas `PT BRL` · `EN USD US$ 0.175` · `ES USD es-419 US$ 0.175`: **PASSA**.

### Lista consolidada de defeitos (nenhum corrigido — aguardando decisão do Hamilton)
1. **D1 [Menor — Acessibilidade/Teclado]:** tecla `Esc` não fecha o painel do Guia Rápido (`#chatPanel`); fecha Stories e Lightbox.
2. **D2 [Menor — i18n]:** link WhatsApp do botão `"Quero encomendar"` dentro do `#storyModal` não tem `data-i18n-href`; em EN/ES abre o texto pré-preenchido em português.
3. **D3 [Menor — UX/Calendário]:** `24/12/2026` e `25/12/2026` exibem `aria-label` `indisponível` (`past`) em vez de `Lotado` (`full`) porque `isPast` tem precedência sobre `isFull` (ambas seguem bloqueadas).
4. **D4 [Cosmética — i18n]:** toast ativo no momento da troca de idioma mantém o idioma anterior durante os `~3 s` restantes até sumir.
5. **D5 [Cosmética — Visual]:** no `#storytelling` com `prefers-reduced-motion: reduce`, o emoji de cerejas/morango (`#stTopper`) aparece levemente deslocado no celular (`vp-360x740-light.png`).

*(Nenhuma falha crítica ou maior encontrada em toda a bateria!)*

### Prints desta bateria (`qa-full-proofs/`)
`vp-360x740-light.png`, `vp-360x740-dark.png`, `vp-390x844-light.png`, `vp-390x844-dark.png`, `vp-768x1024-dark.png`, `vp-1366x768-light.png`, `vp-1366x768-dark.png`, `vp-1920x1080-dark.png`, `vp-3440x1440-dark.png`, `qa-footer-fireworks.png`, `qa-report.json`.

---

## 17. Correção dos 5 Defeitos da Bateria (D1–D5, 2026-12-24)

Publicado **somente** na prévia temporária `magic-bakery-preview` (commit **`ee92afa`** · `app.min.js?v=233c4705` · `sw.js` `mb-233c4705`). Oficial `magic-bakery-landing-page` (`main`) **intocado** em **`a8e3f8e`**.

| ID | Correção aplicada | Evidência ao vivo (`?nocache=d1d5-233c4705`) |
|---|---|---|
| **D1** | Tecla `Esc` fecha `#chatPanel`, atualiza `aria-expanded="false"` em `#chatFab` e devolve o foco ao botão (`assets/app.js`). | ✅ `wasOpen: true` → após `Esc`: `open: false`, `fabExpanded: "false"`, `activeId: "chatFab"`. |
| **D2** | Adicionado `data-i18n-href="waStory"` no `#storyModal a.btn` (`build-html.mjs`) + chave `waStory` em PT/EN/ES (`assets/data.js`). | ✅ PT `"Olá, Nicky! Vi os destaques..."` · EN `"Hi, Nicky! I saw the Magic Bakery highlights..."` · ES `"¡Hola, Nicky! Vi los destacados de Magic Bakery..."`. |
| **D3** | Em `renderCalendar()` (`assets/app.js`), `isFull` agora tem precedência sobre `isPast`. | ✅ `24/12/2026` e `25/12/2026`: **`cal-day full` (`Lotado`)**, `disabled: true` · `23/12/2026`: `cal-day past` (`indisponível`) · `31/12/2026`: `cal-day full` (`Lotado`). |
| **D4** | Em `applyLang()` (`assets/app.js`), limpa imediatamente o `#toast` ativo ao trocar de idioma (`clearTimeout` + remove `.show`). | ✅ `toastBeforeSwitch: true` → após clicar idioma: `toastAfterSwitch: false`. |
| **D5** | Em `.st-topper` (`assets/styles.css`): `white-space: nowrap; width: auto; min-width: 150px; bottom: 194px; font-size: 2.2rem; letter-spacing: 2px; line-height: 1;`. | ✅ Print `d5-storytelling-mobile.png` (`360×740`, `reduced-motion: reduce`): `🍓 ✨ 🍒` alinhados em 1 linha acima da cobertura de chocolate. |

- **`verify-build.mjs`:** `69/69` assets OK, `232/232` chaves HTML (`PT=116 EN=116 ES=116`, `diffEN=[]`, `diffES=[]`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido.
- **Status final dos defeitos:** **`0` críticos · `0` maiores · `0` menores · `0` cosméticos pendentes.**

---

## 18. Reteste Profundo + Correção de N1 e N2 (2026-12-24)

Publicado **somente** na prévia temporária `magic-bakery-preview` (commit **`b26c982`** · `app.min.js?v=6bd477fc` · `sw.js` `mb-6bd477fc`). Oficial `magic-bakery-landing-page` (`main`) **intocado** em **`a8e3f8e`**.

- **Lighthouse 3× pós-D1–D5 (URL pública):** Mobile **`98 · 98 · 98`** (`TBT 20 ms`, `334–335 KiB`, `A11y/BP/SEO: 100/100/100`) · Desktop **`100 · 100 · 100`** (`TBT 0 ms`, `CLS 0.003`, `380 KiB`, `A11y/BP/SEO: 100/100/100`).
- **Casos de borda aprovados no reteste (`ee92afa`):** âncoras (`scrollMarginTop: 154` > `136`), `#budgetForm` PT/EN/ES (validação + domingo + WA + contador `30→31`), CEP RMC (`R$ 35`), fora da área (`SP`), Curitiba (`R$ 12`), toggle retirada (`R$ 0 ↔ R$ 12`), persistência/limpar carrinho, setas `ArrowLeft`/`ArrowRight` no lightbox, QR decodificado nos **2 temas** (claro e escuro), `0` âncoras mortas, `0` `.reveal` presos, `0` erros JS/HTTP.
- **N1 corrigido (`nav` + `.btn.hcta`):** `nav` travado em `flex: 0 0 460px; justify-content: flex-end; flex-wrap: nowrap` (`build-html.mjs`) e `.btn.hcta` em `width: 132px` (`assets/styles.css`). **Teste ao vivo (`?nocache=n1n2-6bd477fc`):** **`N1_movedCount: 0`** (`navW: 460/460/460`, `hctaW: 132/132/132`) em PT→EN→ES→PT e `1024px` sem overflow (`overflowX: false`, `headerOverflow: false`).
- **N2 corrigido (`ordCopyFail`):** adicionada chave PT/EN/ES em `assets/data.js` e atualizados `.catch` e `else` de `#btnCopyOrder` em `assets/app.js`. **Teste ao vivo:** PT `"Não foi possível copiar automaticamente — selecione e copie manualmente."` · EN `"Could not copy automatically — please select and copy manually."` · ES `"No se pudo copiar automáticamente — selecciona y copia manualmente."`.
- **`verify-build.mjs`:** `69/69` assets OK, `232/232` chaves HTML (`PT=117 EN=117 ES=117`, `diffEN=[]`, `diffES=[]`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido.
- **Status final:** **`0` defeitos pendentes.**

---

## 19. Promoção — Etapa 1: Branch `missao/melhorias-premium` (2026-12-24)

Build final da prévia (`b26c982`, `app.min.js?v=6bd477fc`, `sw.js` `mb-6bd477fc`) promovida para a branch **`missao/melhorias-premium`** no repositório oficial **`HamiltonTrindadeJunior/magic-bakery-landing-page`**. **Nenhum merge na `main` realizado.**

- **Branch criada:** **`missao/melhorias-premium`** (a partir de `main` `a8e3f8e`)
- **Commit 1 (site completo, 115 arquivos idênticos ao `b26c982`):** **`b103a6e`** (`b103a6e06328888586e1bc48613ddd5d16849051`)
- **Commit 2 (docs da ponte + configurador 3D arquivado em `ponte/arquivado/configurador-3d/`):** **`5bcf657`** (`5bcf657834ffdd12d2ea87f8d30f5066b0834755`)
- **Link de compare:** https://github.com/HamiltonTrindadeJunior/magic-bakery-landing-page/compare/main...missao/melhorias-premium
- **Diff vs. prévia `b26c982`:** **`0` diferenças** nos `115/115` arquivos do site (validado por SHA-1 exato de cada blob Git).
- **Diferenças intencionais (arquivos oficiais preservados/adicionados — 16):** `.gitignore`, **`CNAME`** (`magicbakery.com.br`), `LICENSE`, `README.md` (oficial, não o README temporário da prévia), e `ponte/` (documentos existentes da ponte + `ponte/ESTADO.md` + `ponte/arquivado/configurador-3d/*`).
- **`verify-build.mjs`:** `69/69` assets OK, `232/232` chaves HTML (`PT=117 EN=117 ES=117`, `diffEN=[]`, `diffES=[]`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido.
- **Confirmação de não-impacto:**
  - `main` oficial: **`a8e3f8e5a899ddf2cc72130014dd49bfd3b8e10c`** (intocado).
  - GitHub Pages oficial: `source.branch = "main"`, `cname = "magicbakery.com.br"`, `status = "built"`.
  - **`https://magicbakery.com.br/`** pós-push: `HTTP 200 | len=138540 | hasAppMinJs=False` (mesma versão antiga da `main`).
  - **`magic-bakery-preview`**: mantido vivo e intocado em **`b26c982`** (`HTTP 200`, `hasHash6bd477fc=True`).

---

## 20. Correção na Branch Pós-Promoção (2026-12-24)

Aplicada **somente** na branch **`missao/melhorias-premium`** do repositório oficial `HamiltonTrindadeJunior/magic-bakery-landing-page` (`app.min.js?v=b5cc78de`, `sw.js` `mb-b5cc78de`). **`main` (`a8e3f8e`)** e **`magic-bakery-preview` (`b26c982`)** **intocados**. Nenhum merge realizado. `assets/video-cozinha.mp4` **intocado** (não é defeito, conforme verificado pela Kiki).

| Item | Diagnóstico / Alteração | Evidência de teste (Chrome headless em `127.0.0.1:8787`) |
|---|---|---|
| **1) Mensagem de CEP não encontrado** | A chave `ordCepNotFound` **já existia** em `assets/data.js` e já era usada em `assets/app.js:644` (não foi criada `cepNotFound` duplicada/morta). O texto em PT persistia ao trocar para EN/ES porque `#cepResult` não era atualizado em `applyLang()`. **Correção:** (a) textos de `ordCepNotFound` ajustados exatamente ao pedido em EN/ES (`PT` já idêntico); (b) criado rastreamento `lastCepMsg` + `renderLastCepMsg()` chamado dentro de `applyLang()`, re-traduzindo **qualquer** status/erro de CEP e reformatando a taxa (`R$` ↔ `US$`) ao trocar o idioma sem reconsultar. | ✅ **`99999-999`:** PT `"CEP não encontrado. Verifique os números ou combine pelo WhatsApp."` → troca p/ EN sem reconsultar `"Postal code not found. Please check the numbers or arrange it on WhatsApp."` → troca p/ ES sem reconsultar `"Código postal no encontrado. Verifica los números o consúltalo por WhatsApp."` (idem em consulta nova direta em EN e ES).<br>✅ **`123` (curto):** PT / EN / ES atualizados.<br>✅ **`80010-000` (Curitiba):** PT `R$ 12,00` → EN `US$ 2` → ES `US$ 2`. |
| **2) `"Mostrar seletor de datas"` no orçamento** | **Não é texto do site:** varredura em `index.html`, `assets/*.js` e `assets/*.css` retornou **`0` ocorrências** de `seletor`, `selector` ou `date picker`. Em `#budgetForm`, `#budDate` é um `<input type="date" required>` nativo — `"Mostrar seletor de datas"` é o rótulo interno do botão do Shadow DOM do Chromium (localizado pelo idioma do navegador/SO, igual ao placeholder `dd/mm/aaaa`). **Nenhuma chave morta foi criada.** *(Caso queiram tradução independente do navegador no futuro, seria preciso substituir o input nativo por um seletor JS customizado.)* | ✅ `tag: "INPUT"`, `type: "date"`, `required: true`, `htmlHasSeletor: false`. |
| **3) `"Limpar pedido"` (`#btnClearOrder`)** | **Bug confirmado:** antes só zerava `cart`. **Correção (`assets/app.js`):** agora também reseta `deliveryInfo`, `pickupMode`/`pickupCheck.checked`, `lastCepMsg = null`, `cepInput.value = ''`, `cepRes.textContent = ''` e `cepRes.className = 'cep-result'`. | ✅ Com erro (`99999-999`): `cepVal: ""`, `cepText: ""`, `cepShow: false`, `cepClass: "cep-result"`, `totDelivery: "—"`; trocar idioma depois **não ressuscita** o erro (`""`).<br>✅ Com CEP válido (`80010-000`) + retirada marcada + item: `pickupChecked: false`, `cepVal: ""`, `cepText: ""`, `totDelivery: "—"`. |

- **`verify-build.mjs`:** `69/69` assets OK, `232/232` chaves HTML (`PT=117 EN=117 ES=117`, `diffEN=[]`, `diffES=[]`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido.
- **Console / Runtime:** `consoleErrors: []` em ambos os scripts (`verify-branch-fix.mjs` e `verify-branch-fix-valid.mjs`).
- **Commit na branch `missao/melhorias-premium`:** registrado no log da entrega abaixo (base `5bcf657`, sem merge).

---

## 21. Correção Completa da Auditoria (14 itens + bônus ViewTransition, 2026-12-24)

Aplicada **somente** na branch **`missao/melhorias-premium`** do repositório oficial `HamiltonTrindadeJunior/magic-bakery-landing-page` (`app.min.js?v=0ab0e70b`, `sw.js` `mb-0ab0e70b`). **`main` (`a8e3f8e`)** e **`magic-bakery-preview` (`b26c982`)** **intocados**. Nenhum merge realizado.

| # | Severidade | Correção aplicada | Evidência verificada (Chrome headless em `127.0.0.1:8787`) |
|---|---|---|---|
| **1** | Maior | `lookupCep()` (`assets/app.js`) agora zera `deliveryInfo` e chama `renderCart()` quando CEP tem `< 8` dígitos. | ✅ Após `80010-000` (`R$ 12,00` / total `R$ 97,00`), digitar `123` exibe `"Digite um CEP válido com 8 dígitos."` e corrige entrega para `—` / total `R$ 85,00`. |
| **2** | Maior | Adicionados `cepReqId` + `AbortController` (timeout `8 s`) + checagem `r.ok` em `lookupCep()`, cancelados também em `#btnClearOrder`. | ✅ `fetch` lento (400 ms) cancelado por `Limpar pedido` (60 ms): `cepInputVal: ""`, `cepText: ""`, `cepShow: false`, `totDelivery: "—"`. HTTP `500` exibe `ordCepError`. |
| **3** | Menor | Removidos `[data-quick-add], [data-add-prod]` de `ORDER_CTA_SEL` (`assets/adendo2.js`); contador `30+` agora sobe `+1` apenas em cliques de envio/encomenda real (nunca no mero "Adicionar"). | ✅ `30+` → quick-add **`30+`** → enviar pedido no WhatsApp **`31+`** (sem duplo incremento). |
| **4** | Menor | Adicionado `clampPreviewX()` em `#idxFloatPreview` (`assets/adendo2.js`), virando à esquerda do cursor e mantendo margem mínima de `16 px`. | ✅ Em `clientX: 1250` (`1366 px`): `left: 995, right: 1235`, `clipsRight: false`, `clipsLeft: false`. |
| **5** | Menor | Criada `rerenderChatLang()` em `assets/app.js` (chamada em `applyLang()`), preservando `chatState.step` e `chatState.answers` ao trocar de idioma. | ✅ Chat aberto com 1 resposta (`4` bolhas) → troca PT→EN: mantém `4` bolhas (`firstBot: "Hi! What occasion..."`, `firstUser: "Aniversário"`, `secondBot: "When do you need it?..."`). |
| **6** | Menor | Restaurado foco ao elemento disparador (`lbTriggerEl` / `storyTriggerEl`) ao fechar `#lightbox` e `#storyModal`; adicionado `pointercancel` e guarda contra `button` no swipe de `#lightbox`. | ✅ `lb` retorna foco para `.folio-thumb`; `story` retorna foco para `.story-ring-btn`. |
| **7** | Menor | Hidratação imediata quando `location.hash` está presente; listener `focusin` adicionado e fallback reduzido de `4500 ms` para `1200 ms`. | ✅ Abrindo `/#pedido`, após `350 ms`: `catalog: 4`, `stories: 2`, `cal: 40`, `budTypes: 5`. |
| **8** | Menor | Removidos 7 arquivos órfãos `brownie-pro*` de `assets/` e movido `assets/three.min.js` (`670 KB`) para `ponte/arquivado/configurador-3d/three.min.js` (`~1,16 MB` fora do diretório servido). | ✅ Removidos da árvore da branch (`assets/` limpo; `three.min.js` preservado no arquivo). |
| **9** | Cosmética | Removido bloco morto `.custom-cursor-dot`/`.custom-cursor-ring` e seu loop `requestAnimationFrame` de `assets/app.js`. | ✅ `deadDot: false`, `deadRing: false`, `follower: true`, `bodyClass: "has-follower"`. |
| **10** | Cosmética | Removida função morta `registerCustomEasings()` de `assets/adendo2.js`. | ✅ Confirmado no código/build. |
| **11** | Cosmética | Removido cheque enganoso `WebGLRenderingContext` e atualizado comentário em `assets/adendo2.js` para refletir honestamente efeito Canvas 2D. | ✅ Confirmado no código/build. |
| **12** | Cosmética | Removido typo `'reboças': 14` de `neighborhoodFees` em `assets/data.js` (mantendo `'rebouças'` e `'reboucas'`). | ✅ Confirmado no código/build. |
| **13** | Cosmética | Substituído `setTimeout(syncAdendoLang, 20)` por `window.__syncAdendoLang()` chamado diretamente no final de `applyLang()`. | ✅ `hand0` sincroniza junto com `lang: "en"` (`"family recipe"`). |
| **14** | Cosmética | `#btnClearOrder` agora zera também `selectedDate = ''` e chama `renderCalendar()`. | ✅ `"Data escolhida: 26/12/2026"` → `"Data escolhida: Nenhuma data selecionada"`. |
| **Bônus** | Menor | Adicionado `.catch(function(){})` em `vt.ready` e `vt.finished` dentro de `withVT()` (`assets/adendo2.js`), eliminando `AbortError: Transition was skipped` em trocas rápidas de idioma. | ✅ `errsAfterRapidLang: 0`, `errs: []`. |

- **`verify-build.mjs`:** `69/69` assets OK, `232/232` chaves HTML (`PT=117 EN=117 ES=117`, `diffEN=[]`, `diffES=[]`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido.
- **Bundle:** `app.min.js` `88.7 KB` (`?v=0ab0e70b`, `sw.js` `mb-0ab0e70b`).
- **Commit na branch `missao/melhorias-premium`:** registrado no log da entrega abaixo (pai `4b8e07d`, sem merge).

---

## 22. Conferência Adversarial + 3 Correções Finais (2026-12-24)

Aplicada **somente** na branch **`missao/melhorias-premium`** do repositório oficial `HamiltonTrindadeJunior/magic-bakery-landing-page` (`app.min.js?v=2b3f3774`, `sw.js` `mb-2b3f3774`). **`main` (`a8e3f8e`)** e **`magic-bakery-preview` (`b26c982`)** **intocados**. Nenhum merge realizado.

| # | Severidade | Correção aplicada | Evidência verificada |
|---|---|---|---|
| **1** | Menor | Criado `chatStepTimer` (`assets/app.js`) com `clearTimeout` em `answerChat()`, `resetChat()` e `rerenderChatLang()`, eliminando a race condition de `220 ms` ao trocar idioma após clicar num chip. | ✅ `chatRace220`: antes `botCount: 4, quickRows: 2` (pergunta duplicada) → depois **`botCount: 3, userCount: 2, quickRows: 1`**. |
| **2** | Menor | Fallback idle de `hydrateWidgets()` (`assets/app.js`) restaurado de `1200 ms` para `4500 ms` (mantendo hidratação imediata em `location.hash`, `scroll`, `pointerdown` e `focusin`). | ✅ `/#orcamento` segue hidratando em `300 ms` (`budTypes: 5, catalog: 4`). Lighthouse local (sem gzip/brotli do CDN): Mobile `93` (`TBT 170 ms`, `CLS 0.092`, `100/100/100`) e Desktop `96` (`TBT 100 ms`, `CLS 0.086`, `100/100/100`). |
| **3** | Cosmética | Removidas regras CSS mortas `.custom-cursor-dot`, `.custom-cursor-ring` e `.cursor-hover` em `assets/styles.css` (recompilados `styles.min.css` e inline de `index.html`). | ✅ `0` ocorrências em `index.html`, `assets/*.js` e `assets/*.css`; `index.html` reduziu de `130.3 KB` para `129.6 KB`. |

- **`verify-build.mjs`:** `69/69` assets OK, `232/232` chaves HTML (`PT=117 EN=117 ES=117`, `diffEN=[]`, `diffES=[]`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido.
- **Suíte adversarial (`recheck-1924ec8-dyn.mjs`):** **`errs: []`**, **`warns: []`**, **`httpErrs: []`** (`cepABWinner`, `afterClearSend`, `chatComplete`, `midChatCheck`, `chatRace220`, `5/5 handNotes`, `cnt`, `clampLeft/Right`, `lb`, `storyBackdropFocus`, `mob360` — todos aprovados).
- **Commit na branch `missao/melhorias-premium`:** registrado no log da entrega abaixo (pai `1924ec8`, sem merge).

---

## 23. Blindagem Defensiva do Carrinho (`mb-cart-v1`, 2026-12-24)

Aplicada **somente** na branch **`missao/melhorias-premium`** (`app.min.js?v=30a557af`, `sw.js` `mb-30a557af`). **`main` (`a8e3f8e`)** e **`magic-bakery-preview` (`b26c982`)** **intocados**. Nenhum merge realizado.

- **Alteração (`assets/app.js`):** validação defensiva ao hidratar `mb-cart-v1` — filtra apenas itens com `key` string não-vazia, `name` string/objeto válido, `priceBRL` número finito `>= 0` e `qty` número finito `> 0` (arredondado com `Math.floor` e mínimo `1`), regravando o `localStorage` limpo se descartar algum item.
- **Testes (Chrome headless em `127.0.0.1:8787`, `errs: []`):**
  - Item incompleto `[{ key: 'bad', name: 'X' }]` → carrinho vazio (`R$ 0,00`), `localStorage` limpo para `"[]"`.
  - Mix de `null`, `priceBRL: -5`, `qty: 0`, `priceBRL: '10'` + item válido (`priceBRL: 85, qty: 2.7`) → manteve apenas `1` linha (`qty: 2`, `R$ 170,00`, `storedLen: 1`).
  - JSON corrompido `{BAD` → `R$ 0,00`, `hasNaN: false`.
- **`verify-build.mjs`:** `69/69` assets OK, `232/232` chaves HTML (`PT=117 EN=117 ES=117`, `diffEN=[]`, `diffES=[]`), `0` violações WhatsApp, `3/3` avaliações, tema de Natal mantido.
- **Commit na branch `missao/melhorias-premium`:** registrado no log da entrega abaixo (pai `20b0cbd`, sem merge).

---

## 24. Etapa Final — Merge na `main` + Deploy + Limpeza (2026-12-24)

Merge aprovado por Nicole e Hamilton. **Nenhuma configuração do repositório foi alterada** (`cname`, `CNAME` e `Enforce HTTPS` mantidos).

- **Merge na `main` oficial (`HamiltonTrindadeJunior/magic-bakery-landing-page`):**
  - **SHA do merge:** **`a81cb3a`** (`a81cb3a23260635a7ff7fd5afe88b80e9764f5fa`)
  - **Pais:** `a8e3f8e` (`main` anterior) + `33a4ef2` (`missao/melhorias-premium`, `6` commits à frente, `0` atrás — merge limpo sem conflito).
  - **Deploy GitHub Pages:** run `51519910371` → `completed / success` (`branch=main`, `cname=magicbakery.com.br`, `https_enforced=True`, `status=built`).
- **Smoke test ao vivo em `https://magicbakery.com.br/` (`live-smoke-official.mjs` + `verify-live-qr.mjs`):**
  - Apex `https://magicbakery.com.br/`: **`HTTP 200`**, servindo **`assets/app.min.js?v=30a557af`** (`htmlLen: 132209`).
  - `https://www.magicbakery.com.br/`: **`HTTP 301`** → `https://magicbakery.com.br/`.
  - Console e rede: `consoleErrs: []`, `httpErrs: []`.
  - Contador: **`30+`**.
  - Idiomas e preço (`panetone-gotas`): PT (`pt-BR` / `BR`) `"A partir de R$ 85"` → EN (`en` / `EN`) `"From US$ 15"` → ES (`es` / `ES`) `"Desde US$ 15"`.
  - QR Code oficial: `qr-instagram.svg` `HTTP 200` (`1540` bytes) e `qr-instagram.png` `HTTP 200` (`600×600`, decodificado → **`https://www.instagram.com/magiiic_bakery`**).
- **Limpeza pós-smoke test:**
  - Branch `missao/melhorias-premium`: **APAGADA** (`DELETE ... git/refs/heads/missao/melhorias-premium`, `exit=0`).
  - Repo `HamiltonTrindadeJunior/magic-bakery-preview`: **PENDENTE (ação manual do Hamilton)** — a API retornou **`HTTP 403`** porque o token atual do `gh` não possui o escopo `delete_repo` (tem `'gist', 'read:org', 'repo', 'workflow'`). Para concluir: apagar em `https://github.com/HamiltonTrindadeJunior/magic-bakery-preview/settings` (Danger Zone → Delete this repository) ou rodar `gh auth refresh -h github.com -s delete_repo`.
