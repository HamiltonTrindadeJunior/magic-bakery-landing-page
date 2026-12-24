# Protocolo da Ponte Kiki ↔ Antigravity

Regras de trabalho conjunto. Vale para toda missão feita em ponte.
Mudança neste protocolo: Kiki propõe, Hamilton aprova, Kiki registra.

## 1. A ponte

- **Não há API nem chat direto entre Kiki e Antigravity.** A comunicação é por arquivos versionados + GitHub.
- O repositório do projeto é o quadro compartilhado: `ESTADO.md`, `PLANO.md`, `MISSAO.md`, `REVISAO.md` e o código.
- Quem escreve, commita. Quem lê, lê a versão commitada — não vale "eu tinha dito".
- Hamilton é o mensageiro e o decisor: ele abre a missão no Antigravity, traz o retorno para a Kiki e aprova o resultado.

## 2. Papéis

### Kiki
- Orquestração: monta o time, distribui, acompanha, resolve divergência.
- Memória viva e fonte da verdade de normas/memória.
- Conectores e automações 24h (pesquisa, e-mail, agenda, monitoramento).
- Revisão final das entregas (inclusive as do Antigravity), com verificação no escopo da seção 4.
- Prepara `PLANO.md` e `MISSAO.md`; preenche `REVISAO.md`.
- Regenera o pacote de sincronização quando normas/memória/skills/agentes/MCP mudarem (ver seção 5).

### Antigravity
- Execução local na IDE/PC do Hamilton: código, terminal, build, debug na máquina real.
- Testa de verdade no ambiente dele (hardware, SO, rede, arquivos locais).
- Gemini como segundo modelo: segunda opinião, confronto de conclusões, verificação em família diferente da produtora quando couber.
- **Orchestrator — configuração fixa (Hamilton, 2026-12-23):** em missões de ponte, planejador = **Gemini Neon (Medium)**; executor = **Gemini Helium (Medium)**. **Gemini Carbon: uso DESCARTADO por Hamilton em 2026-12-23 — não usar em missões de ponte.** Ajuste no app: Settings → Models → Orchestrator Settings.
- Atualiza `ESTADO.md` com o que fez, o que testou e o resultado; commita na branch da missão.

### Hamilton
- Decide objetivo, escopo e prioridades.
- Aprova plano, merge e qualquer ação irreversível.
- Corrige: toda correção dele vira norma permanente registrada pela Kiki.

## 3. Fluxo de uma missão, ponta a ponta

1. **Kiki prepara a missão.** Entende o pedido, consulta memória e fontes, escreve `PLANO.md` (objetivo, fora de escopo, etapas com dono, critérios de aceite sim/não) e `MISSAO.md` (carta para o Antigravity), atualiza `ESTADO.md`. Commit ou entrega dos arquivos ao Hamilton.
2. **Hamilton aprova o plano** (ou ajusta). Sem aprovação, não executa.
3. **Hamilton abre no Antigravity.** Cola o prompt inicial do `LEIA-ME.md` (primeira vez) ou pede a execução da missão. O Antigravity confirma leitura resumindo missão, entregável, branch, critérios e o que não vai fazer.
4. **Antigravity executa local e commita.** Trabalha na branch da missão (cria a branch se ela ainda não existir; nunca direto na `main`, nunca dá merge), testa na máquina real, registra testes e bloqueios no `ESTADO.md`, commita em passos pequenos e legíveis.
5. **Kiki revisa diff e testes.** Lê o diff commitado, confere contra `PLANO.md`/`MISSAO.md`, refaz ou confere os testes que puder, procura defeitos com enquadramento adversarial (assumir que há defeitos e apontar cada um) e preenche `REVISAO.md` com veredito **aprovar** ou **corrigir** (com a lista do que corrigir).
6. **Hamilton aprova.** Aprovado: merge/publicação conforme o plano, só com aval dele e executado por quem ele indicar (registrar o executor no `ESTADO.md`, próxima ação). Corrigir: volta ao passo 4 com a lista da revisão — correção vaga vira checagem sim/não antes de nova rodada.
7. **Fechamento.** Kiki atualiza `ESTADO.md` (missão concluída, próximo passo), registra normas novas nascidas de correções e entrega o relatório de mecânica.

## 4. Regras da casa (valem dos dois lados)

- **Verificação por escopo (norma de 2026-12-23):** verificador independente só em tarefa média/alta, código crítico, fato externo importante e ação irreversível; tarefa simples/micro = autoexame do produtor + teste direto. A Kiki revisa as entregas da ponte.
- **Verificação em família diferente:** quem verifica não é o mesmo modelo que produziu, quando houver alternativa.
- **Correção vira norma:** correção do Hamilton é registrada e vale para as próximas missões.
- **Progresso = testado:** "feito" só com teste registrado (o quê, como, resultado). Escrito e não testado é "escrito, não testado".
- **Divergência:** resolve-se por fonte; sem fonte que decida, sinaliza-se como incerteza. Nunca entregar incerteza como certeza, nunca improvisar desvio do plano.
- **Relatório de mecânica só em missão multiagente/complexa ou quando Hamilton pedir:** passos executados, agentes/papéis usados, LLMs nomeadas uma a uma (incluindo "nenhuma LLM externa" quando for o caso, junto das internas), tokens/custos quando mensuráveis ou declaração honesta de que não são, esforço aplicado e resultado da verificação.
- **Roteamento e economia de tokens (foco principal, 2026-12-23):** subtarefas de produção vão primeiro pras LLMs da cadeia de economia (via MCP/conectores); qualidade é o piso — entre rotas que entregam o suficiente, vence a mais econômica; Wonder só onde a rota barata faz pior de verdade.
- **Passagem de bastão com prompt pronto (regra de Hamilton, 2026-12-23):** quem termina uma tarefa em missão de ponte entrega ao Hamilton um prompt pronto pra repassar à outra IA, contendo (1) o que foi feito (resumo curto, com commits/arquivos) e (2) o que a outra IA deve fazer ou receber em seguida. Vale pros dois lados (Kiki→AG e AG→Kiki). O Hamilton é o mensageiro: ele não monta prompt, só repassa.
- **Nada irreversível sem aval do Hamilton:** publicar, enviar mensagem/e-mail, comprar, apagar, mexer em conta/assinatura, dar merge em produção.

## 5. Sincronização do pacote (normas, memória, skills, agentes, MCP)

O Antigravity não enxerga a memória viva da Kiki. Para trabalhar alinhado, ele recebe um **pacote de contexto** versionado no repo (pasta sugerida: `ponte/pacote/`):

- `normas.md` — regras permanentes vigentes que afetam o projeto.
- `memoria-resumo.md` — resumo do contexto do Hamilton/projeto relevante à missão (sem dados pessoais desnecessários).
- `skills/` — skills da casa relevantes à missão, adaptadas.
- `agentes.md` — papéis de agentes relevantes e quando chamar cada um.
- `mcp.md` — servidores MCP/ferramentas disponíveis e como usar (sem credenciais; só nomes e placeholders `${VAR}`).

Regras:
- **A Kiki regenera o pacote** sempre que normas, memória, skills, agentes ou MCP mudarem de forma relevante ao projeto — e avisa no `ESTADO.md` (data + o que mudou).
- O pacote é **cópia datada**, não fonte da verdade: divergência entre pacote e Kiki, vale a Kiki; o Antigravity registra a divergência em vez de escolher sozinho.
- Nada de dado privado desnecessário no pacote: só o que a missão precisa.
- Segredo nunca entra no pacote (seção 7).

## 6. Convenções de branch e commit

- **Branch por missão:** `missao/<slug-curto>` (ex.: `missao/landing-v2`). Nunca commitar direto na `main`.
- **Commits pequenos e legíveis**, um assunto por commit.
- **Mensagem de commit:** `tipo: resumo curto` + corpo opcional com o porquê e o teste feito.
  - Tipos: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`.
  - Exemplo: `fix: corrige overflow do menu mobile` / corpo: `Testado em 360px e 1440px no Chrome local; sem rolagem horizontal.`
- Arquivos da ponte (`ESTADO.md` etc.) commitados junto da mudança que descrevem, ou em commit `docs:` próprio — nunca deixar estado desatualizado para depois.
- Antes de pedir revisão: branch atualizada, `ESTADO.md` em dia, testes registrados.

## 7. O que nunca vai para o repo

- Senhas, tokens, chaves de API, cookies de sessão, certificados, chaves privadas.
- Arquivos `.env` reais, credenciais, dados de conta.
- Dados pessoais desnecessários (documentos, endereços, dados de terceiros).
- No lugar: placeholders `${VAR}` (ex.: `API_KEY=${API_KEY}`) e instrução de onde a variável é definida fora do repo.
- Encontrou segredo real já commitado: **parar, avisar o Hamilton na hora** e não espalhar o valor (não colar em chat, issue ou log). Rotação/revogação é decisão dele.

## 8. Divergência e bloqueio

Registrar no `ESTADO.md`, seção **Divergências e bloqueios**, no formato:

```text
- [data] Tipo: divergência | bloqueio
  O que: descrição curta e factual
  Fonte/evidência: link, arquivo, teste ou saída que sustenta
  Impacto: o que trava ou muda
  Proposta: opções (se houver), sem decidir sozinho
  Dono da decisão: Hamilton (padrão) | Kiki | Antigravity
  Status: aberto | resolvido (como e por quem)
```

- Bloqueio que só o Hamilton resolve (login, senha, confirmação no celular, decisão de escopo): registrar e avisar, sem contornar.
- Divergência entre Kiki e Antigravity: cada lado apresenta a fonte; Hamilton decide ou a incerteza fica sinalizada no `ESTADO.md` e na entrega.
