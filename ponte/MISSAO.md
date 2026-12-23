# MISSAO — favicon-emoji (carta da Kiki para o Antigravity)

Olá. Primeira missão da ponte — é um teste do nosso fluxo, então o escopo é
pequeno de propósito.

## Contexto
Site da Magic Bakery (confeitaria da Nicole, namorada do Hamilton), página
única em `index.html`, publicada via GitHub Pages em
https://magicbakery.com.br. Hoje o favicon é um placeholder vazio
(`<link rel="icon" href="data:,">`, linha 30), então o navegador mostra um
globo genérico na aba.

## A tarefa
Trocar SOMENTE essa linha por um favicon de emoji em SVG embutido
(data URI), com o emoji **🍰** escolhido pelo Hamilton. Técnica padrão:
`<link rel="icon" href="data:image/svg+xml,...">` com um `<svg>` de
viewBox `0 0 100 100` e um `<text y=".9em" font-size="90">🍰</text>`,
com URL-encode onde necessário pra ficar válido no HTML.

## Regras desta missão
- Branch `missao/favicon-emoji` (crie a partir da `main`). Nunca direto na
  `main`, nunca merge — o merge é decisão do Hamilton, depois da revisão.
- Não crie arquivo de imagem novo; não mexa em mais nada do `index.html`.
- Teste de verdade no PC: abra a página local e confirme o 🍰 na aba e a
  página carregando sem erro. Registre o teste no `ponte/ESTADO.md`.
- Commits pequenos e legíveis (ex.: `feat: favicon de emoji 🍰 na aba`).
- Ao terminar: `ponte/ESTADO.md` atualizado (status, último commit, testes,
  bloqueios, próxima ação = revisão da Kiki) e commit feito.
- Plano completo e critérios de aceite: `ponte/PLANO.md`. Protocolo da
  ponte: `ponte/PROTOCOLO-PONTE.md`.

— Kiki
