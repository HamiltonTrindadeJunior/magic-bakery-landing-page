# Ponte Kiki ↔ Antigravity — LEIA-ME

Kit para Hamilton trabalhar com a Kiki e com o Antigravity juntos, unindo o melhor dos dois mundos.

## O que é (e o que não é)

- **Não há API nem chat direto entre Kiki e Antigravity.** Ninguém finge que há.
- A ponte é **arquivos versionados + GitHub**: os dois leem e escrevem nos mesmos arquivos, o Git registra quem fez o quê, e Hamilton decide.
- **Kiki** = orquestração, memória viva, conectores, automações 24h e revisão final. Fonte da verdade de normas e memória.
- **Antigravity** = execução local na IDE/PC do Hamilton, terminal e debug na máquina real, Gemini como segundo modelo.
- **Hamilton** = decisão final. Nada irreversível (publicar, enviar, comprar, apagar, mexer em conta) sem aval dele.

## Arquivos do kit

| Arquivo | Para quê | Quem escreve |
|---|---|---|
| `LEIA-ME.md` | Este guia + prompt inicial | Kiki |
| `PROTOCOLO-PONTE.md` | Papéis, fluxo, sincronização, convenções | Kiki (Hamilton aprova mudança) |
| `ESTADO.md` | Estado compartilhado da missão atual | Quem mexeu por último |
| `PLANO.md` | Objetivo, etapas com dono, critérios de aceite | Kiki propõe, Hamilton aprova |
| `MISSAO.md` | Carta de missão da Kiki para o Antigravity | Kiki |
| `REVISAO.md` | Revisão da Kiki sobre o retorno do Antigravity | Kiki |

## Ordem de uso

1. Hamilton abre (ou cria) o repositório do projeto e coloca estes 6 arquivos na raiz ou numa pasta `ponte/`.
2. Kiki preenche `PLANO.md` e `MISSAO.md` da missão atual e atualiza `ESTADO.md`.
3. Hamilton aprova o plano (ou ajusta). Sem aprovação registrada no `PLANO.md`/`ESTADO.md`, não executa.
4. Hamilton abre o projeto no Antigravity e cola o **prompt inicial** abaixo (só na primeira vez; nas seguintes, basta: "leia ESTADO.md, PLANO.md e MISSAO.md e execute a missão").
5. Antigravity executa local na branch da missão (cria a branch se ela ainda não existir), testa na máquina real, atualiza `ESTADO.md` e commita.
6. Kiki revisa diff e testes, preenche `REVISAO.md` com veredito aprovar/corrigir.
7. Hamilton aprova. Só então merge/publicação — executado por quem ele indicar, e só com aval dele.

## Prompt inicial (colar no Antigravity)

```text
Você vai trabalhar em ponte com a Kiki, a agente pessoal do Hamilton.

Não há canal direto entre você e a Kiki: a ponte são os arquivos deste
repositório + Git. O Hamilton decide; você e a Kiki executam e revisam.

Papéis:
- Kiki: orquestração, memória, normas e revisão final.
  É a fonte da verdade de normas e memória.
- Você (Antigravity): execução local nesta IDE/PC, terminal e debug na
  máquina real. Gemini é o segundo modelo da dupla.
- Hamilton: decisão final. Nada irreversível (publicar, enviar, comprar,
  apagar, mexer em conta) sem aval explícito dele.

Antes de agir, leia nesta ordem:
1. PROTOCOLO-PONTE.md — regras da ponte
2. ESTADO.md — onde a missão está
3. PLANO.md — objetivo, etapas e critérios de aceite
4. MISSAO.md — a sua carta de missão atual
5. ponte/pacote/ — pacote de sincronização (normas, memória-resumo,
   skills, agentes, MCP), se existir no repo. É cópia datada: se
   divergir da Kiki, vale a Kiki; registre a divergência no ESTADO.md.

Regras que valem sempre:
- Só execute se o PLANO.md estiver aprovado pelo Hamilton (status e
  data preenchidos). Sem aprovação, pare e pergunte a ele.
- Trabalhe na branch indicada na MISSAO.md (crie-a se ainda não
  existir); nunca direto na main, nunca dê merge.
- Segredos nunca entram em arquivo do repo: só placeholders ${VAR}.
  Se encontrar um segredo real, pare e avise o Hamilton.
- Progresso só conta o que foi TESTADO: registre o que testou, como
  testou e o resultado, no ESTADO.md.
- Divergência com a Kiki ou com o plano: não improvise. Registre no
  ESTADO.md (seção Divergências e bloqueios), com a fonte, e pergunte
  ao Hamilton.
- Correção do Hamilton vira norma: registre no ESTADO.md para a Kiki
  consolidar.
- Ao terminar: atualize o ESTADO.md (status, último commit, testes,
  bloqueios, próxima ação e dono), faça o commit e resuma para o
  Hamilton o que mudou, o que foi testado e o que falta — incluindo, em missão complexa ou se o Hamilton pedir, a mecânica: passos, agentes/papéis, LLMs usadas nomeadas uma a uma
  (se nenhuma externa, declare "nenhuma LLM externa" junto das
  internas), tokens/custos quando mensuráveis (ou declare que não
  são), esforço e verificação feita.

Confirme que leu os arquivos acima resumindo em poucas linhas: missão
atual, seu entregável, branch, critérios de aceite e o que você NÃO
vai fazer. Só execute depois dessa confirmação.
```

## Regras rápidas da casa

- Verificação por escopo (2026-12-23): verificador independente só em tarefa média/alta, código crítico, fato externo importante e ação irreversível; simples/micro = autoexame + teste direto.
- Correção vira norma permanente.
- Progresso ancorado no que foi testado, não no que foi escrito.
- Divergência resolvida por fonte ou sinalizada como incerteza — nunca entregue como certeza.
- Relatório de mecânica só em missão multiagente/complexa ou a pedido de Hamilton (passos, agentes/papéis, LLMs nomeadas uma a uma incluindo "nenhuma externa", tokens/custos quando mensuráveis ou declaração honesta, esforço, verificação).
