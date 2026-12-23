# PLANO — Missão favicon-emoji

- **Status:** APROVADO por Hamilton em 2026-12-23 13:13 (missão, técnica e emoji definidos por ele no chat com a Kiki)
- **Projeto:** Magic Bakery — landing page (repo `magic-bakery-landing-page`, no ar em https://magicbakery.com.br)
- **Objetivo:** trocar o favicon vazio do site por um emoji 🍰, visível na aba do navegador no lugar do globo genérico.
- **Fora de escopo:** qualquer outra alteração visual, de conteúdo, de SEO ou de performance. Não criar arquivo de imagem novo.
- **Branch:** `missao/favicon-emoji`

## Etapas
1. (Antigravity) Criar a branch `missao/favicon-emoji` a partir da `main`.
2. (Antigravity) Em `index.html`, substituir SOMENTE a linha do favicon vazio (`<link rel="icon" href="data:,">`, linha 30) por um favicon SVG embutido com o emoji 🍰 (data URI `image/svg+xml` com `<text>` contendo 🍰; URL-encode onde o HTML exigir).
3. (Antigravity) Testar local: abrir a página e confirmar o 🍰 na aba do navegador; confirmar que a página carrega sem erros; conferir o diff (só a linha do favicon + arquivos da ponte).
4. (Antigravity) Atualizar `ponte/ESTADO.md` (o que fez, testes, resultado) e commitar em passos pequenos e legíveis.
5. (Kiki) Revisar diff e testes e preencher `ponte/REVISAO.md` com veredito aprovar ou corrigir.
6. (Hamilton) Aprovar → merge na `main` por quem ele indicar → GitHub Pages publica sozinho.

## Critérios de aceite (sim/não)
- [ ] A aba do navegador mostra 🍰 em vez do globo genérico (teste local registrado no ESTADO.md)
- [ ] O diff do `index.html` muda SOMENTE a linha do favicon
- [ ] Nenhum arquivo novo de imagem foi criado
- [ ] A página continua carregando sem erro (registrado no ESTADO.md)
- [ ] `ponte/ESTADO.md` atualizado com testes e resultado
