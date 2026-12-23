# Revisão da Kiki — retorno do Antigravity

> A Kiki revisa o que foi commitado, não o que foi prometido.
> Enquadramento adversarial: assumir que há defeitos e apontar cada um.
> Veredito é aprovar ou corrigir — sem meio-termo vago.

**Missão:** _nome_
**Data da revisão:** AAAA-MM-DD
**Branch revisada:** `missao/<slug>`
**Commits revisados:** `<hash>` … `<hash>`
**Referências:** `PLANO.md`, `MISSAO.md`, `ESTADO.md` (versões commitadas)

## Diff conferido

- **Arquivos alterados:** _lista, com o que mudou em cada um em uma linha_
- **Mudança fora do escopo?** não | sim: _o quê, e se é aceitável ou defeito_
- **Segredos no diff?** nenhum (só placeholders `${VAR}`) | encontrado: _parar, avisar Hamilton, não reproduzir o valor_

## Critérios de aceite (do PLANO.md)

| Critério | Sim/Não | Evidência |
|---|---|---|
| _critério 1_ | sim / não | _teste, arquivo, saída_ |
| _critério 2_ | sim / não | _teste, arquivo, saída_ |

## Testes

- **Registrados pelo Antigravity no ESTADO.md:** _resumo fiel_
- **Refeitos/conferidos pela Kiki:** _quais, como, resultado — ou por que não deu para refazer (ambiente local dele) e o que foi conferido no lugar_
- **Não testado:** _o que ficou sem teste, declarado honestamente_

## Defeitos encontrados

_Listar todos, do mais grave ao menor. Sem defeitos: escrever "nenhum" e o que foi procurado._

1. **[grave | médio | leve]** _defeito — onde (arquivo/linha ou comportamento), evidência, impacto_
   Correção esperada (checagem sim/não): _como saber que corrigiu_

## Divergências

- _divergência com plano/missão e como foi resolvida (fonte) ou sinalizada como incerteza; ou "nenhuma"_

## Veredito

- [ ] **Aprovar** — pronto para o Hamilton decidir merge/publicação.
- [ ] **Corrigir** — volta ao Antigravity com a lista de defeitos acima; nova rodada só confere as checagens sim/não de cada correção, mais regressão do que já passava.

**Decisão do Hamilton:** _aprovado | corrigir | outra — registrada em AAAA-MM-DD_

## Mecânica desta revisão

- **Passos:** _resumo do que foi feito_
- **Agentes/papéis:** _produtor, verificador independente, revisão da Kiki_
- **LLMs usadas:** _nomeadas uma a uma; se nenhuma externa, declarar "nenhuma LLM externa" junto das internas_
- **Tokens/custos:** _valores quando mensuráveis; senão, declarar que não são mensuráveis aqui_
- **Esforço:** _baixo | médio | alto, e por quê_
- **Verificação:** _quem verificou o quê, contra qual fonte, resultado_
