# Configurador 3D Arquivado ("Monte seu Bolo Mágico")

Arquivado na **Rodada 4 (2026-12-23)** por decisão do Hamilton, fora da árvore publicada em `magic-bakery-preview`.

## Conteúdo arquivado
- `configurador.html`: seção `<section id="configurador">` completa e o bloco `.hero-stage-cta`.
- `cake-3d.js`: lógica do configurador, cálculo de preço ao vivo, renderização procedural Three.js (sem vela mágica e sem pérolas douradas) e lazy-loading de `assets/three.min.js`.
- `configurador.css`: estilos `.configurator-card`, `.cfg-*`, `.opt-chip`, `.hero-stage-cta`, `.stage-hint`, `.mini-btn`.
- `cake-config-data.js`: objeto `cakeConfig` e chaves `cfg*`/`stageHint`/`cakeReset`/`navConfig` em PT-BR/EN/ES.

## Como restaurar no futuro
1. Copiar `window.ARCHIVED_CAKE_CONFIG` de volta como `cakeConfig` em `assets/data.js` e mesclar `ARCHIVED_CAKE_UI` em `MAGIC_DATA.ui`.
2. Reinserir o CSS de `configurador.css` em `assets/styles.css`.
3. Reinserir o HTML de `configurador.html` em `build-html.mjs` (logo após `#storytelling`) e o link `<a href="#configurador" data-i18n="navConfig">Monte seu Bolo</a>` no `<nav>`.
4. Reinserir o JS de `cake-3d.js` em `assets/app.js` e chamar `renderConfiguratorUI()` em `hydrateWidgets()` e `applyLang()`.
5. Adicionar `'./assets/three.min.js'` de volta em `sw.js` (`SHELL_ASSETS`) e garantir que `assets/three.min.js` esteja na pasta `assets/`.
6. Rodar `build-html.mjs` e `verify-build.mjs`.
