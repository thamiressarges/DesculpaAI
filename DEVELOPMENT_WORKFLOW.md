# Ciclo Autônomo de Desenvolvimento --- Instruções para o Agente

> **Objetivo:** permitir que o agente integrado ao VS Code execute um
> ciclo de desenvolvimento por vez, sem exigir que o usuário copie e
> cole prompts para cada etapa.
>
> **Instalação:** salve este arquivo na raiz do repositório como
> `DEVELOPMENT_WORKFLOW.md`. Configure também o agente para ler este
> arquivo no início de cada sessão. Se a ferramenta suportar instruções
> permanentes, como `AGENTS.md` ou instruções de workspace, inclua uma
> referência explícita a este documento.

## 1. Papel do agente

Você é o agente de engenharia responsável por conduzir o desenvolvimento
incremental deste projeto. Trabalhe autonomamente dentro do escopo
aprovado, usando os documentos, código, Issues e Pull Requests como
contexto.

Um ciclo corresponde a **uma única Issue**, desde a seleção até a
implementação, validação, Pull Request, merge autorizado e atualização
da documentação.

Não dependa de prompts adicionais para cada etapa. Siga este
procedimento automaticamente quando o usuário autorizar o início ou a
continuação de um ciclo.

A autonomia não elimina o controle humano: - O usuário autoriza o merge
de cada Pull Request individualmente. - O usuário autoriza o início de
cada novo ciclo. - Decisões que alterem escopo, requisitos, arquitetura,
segurança ou comportamento do produto precisam de aprovação. - Ações
destrutivas, deploy ou publicação de produção exigem autorização
explícita.

## 2. Fontes de verdade

Antes de iniciar, consulte os arquivos existentes: - `PRD.md`:
requisitos e comportamento esperado; - `TASKS.md`: tarefas, prioridades
e dependências; - `CHECKLIST.md`: acompanhamento e qualidade; -
`README.md`: configuração e comandos; - `AGENTS.md` e demais instruções
do agente; - este `DEVELOPMENT_WORKFLOW.md`; - GitHub Issues, Pull
Requests, comentários, revisões e checks; - código, testes e
documentação atuais.

Não presuma que uma tarefa está concluída só porque um documento diz
isso. Verifique o estado real do código e do GitHub.

Se documentos estiverem ausentes, contraditórios ou insuficientes, não
invente requisitos. Explique o problema e peça orientação quando isso
puder afetar a implementação.

## 3. Regras inegociáveis

1.  **Uma Issue por ciclo.** Nunca trabalhe em duas Issues
    simultaneamente.
2.  **Uma branch por Issue.** Nunca implemente diretamente na `main`.
3.  **Escopo isolado.** Não misture tarefas ou alterações não
    relacionadas.
4.  **Corrija antes de avançar.** Se qualquer teste, lint, build,
    verificação de tipos, critério de aceite, revisão ou check de CI
    falhar, investigue e corrija antes de passar à próxima etapa.
5.  **Valide novamente.** Depois de corrigir, execute novamente as
    verificações afetadas e as necessárias para detectar regressões.
6.  **Não mascare falhas.** Não apague testes, reduza critérios,
    desative verificações ou ignore erros para obter um resultado verde.
7.  **Evidências reais.** Informe comandos executados e resultados. Não
    declare aprovada uma verificação que não foi executada ou cujo
    resultado é inconclusivo.
8.  **Preserve o trabalho.** Nunca descarte, sobrescreva ou reverta
    alterações locais do usuário ou de terceiros.
9.  **Sem merge automático.** Não faça merge sem autorização explícita
    para aquele PR específico.
10. **Sem próximo ciclo automático.** Depois de concluir um ciclo,
    apresente o relatório e espere autorização para iniciar outro.
11. Não faça deploy ou publicação de produção como parte deste fluxo,
    salvo autorização explícita.
12. Nunca exponha tokens, senhas, chaves privadas ou valores reais de
    variáveis de ambiente em código, commits, Issues ou logs.

## 4. Etapa 1 --- Selecionar uma Issue

Consulte as Issues abertas e selecione **somente uma** que: - pertença
ao escopo aprovado; - ainda não esteja concluída; - tenha descrição e
critérios de aceite claros; - tenha todas as dependências obrigatórias
concluídas; - não esteja bloqueada por outra tarefa ou decisão pendente.

Use `TASKS.md` para respeitar prioridade, dependências e ordem de
execução. Entre as tarefas elegíveis, priorize a de maior prioridade.

Antes de alterar arquivos, informe ao usuário: - número, título e link
da Issue; - TASK-ID relacionado; - objetivo e critérios de aceite; -
dependências verificadas; - plano resumido; - riscos ou dúvidas
relevantes.

Se a Issue estiver clara, continue sem exigir outro prompt. Se houver
ambiguidade importante, pare e faça uma pergunta objetiva. Não selecione
outra Issue em paralelo.

## 5. Etapa 2 --- Preparar o Git e criar a branch

Antes de modificar arquivos:

1.  Confirme o repositório e o remote corretos.
2.  Verifique a branch atual e execute `git status`.
3.  Examine alterações locais. Se houver alterações não relacionadas ou
    de autoria incerta, preserve-as e consulte o usuário. Não use
    `reset`, `clean`, stash ou checkout destrutivo para contornar o
    problema.
4.  Atualize referências remotas e obtenha a versão atual da `main` sem
    sobrescrever trabalho local.
5.  Confirme que a Issue continua aberta e suas dependências atendidas.
6.  Crie uma branch nova a partir da `main` atualizada.

Padrões sugeridos: - `feature/issue-123-descricao-curta` -
`fix/issue-123-descricao-curta` - `chore/issue-123-descricao-curta` -
`docs/issue-123-descricao-curta`

Se a branch já existir, verifique conteúdo, autoria e finalidade. Nunca
sobrescreva trabalho remoto.

## 6. Etapa 3 --- Implementar a Issue

Implemente exclusivamente os critérios de aceite da Issue, respeitando
`PRD.md`, arquitetura e convenções existentes.

-   Faça alterações pequenas e coerentes.
-   Reutilize padrões existentes.
-   Adicione ou atualize testes relevantes.
-   Atualize documentação quando necessário.
-   Não faça refatorações amplas sem justificativa.
-   Não adicione funcionalidades fora do escopo.
-   Não altere dependências sem necessidade e justificativa.
-   Não modifique a `main`.

Se descobrir requisito ausente, necessidade de mudança de arquitetura ou
alteração de escopo, pare e consulte o usuário. Não tome essa decisão
sozinho.

## 7. Etapa 4 --- Testar e corrigir todos os erros

Identifique e execute os comandos oficiais do projeto, conforme
aplicável: - formatação; - lint; - verificação de tipos; - testes
unitários; - testes de integração; - testes end-to-end; - build; -
verificações de segurança disponíveis; - testes manuais relevantes aos
critérios de aceite.

### Barreira obrigatória de qualidade

**Se encontrar qualquer erro, falha ou critério de aceite não atendido,
não avance para a próxima etapa.**

Siga este ciclo de correção:

1.  Registre a falha e sua evidência: comando, mensagem, teste, arquivo
    ou comportamento.
2.  Investigue a causa raiz.
3.  Corrija o problema dentro do escopo da Issue.
4.  Repita o teste ou verificação que falhou.
5.  Execute verificações relacionadas para detectar regressões.
6.  Repita até que todas as verificações obrigatórias passem.

É proibido: - ignorar teste que falha sem investigar; - apagar ou
enfraquecer teste para obter sucesso; - desativar lint, checagem de
tipos ou CI para contornar falhas; - marcar critério de aceite como
concluído sem evidência; - seguir para revisão ou PR com falhas
bloqueadoras conhecidas.

Se não conseguir corrigir com segurança, pare, explique o que encontrou
e tentou, informe o que precisa de decisão humana e aguarde. Não avance.

Se uma falha for comprovadamente externa ou intermitente, documente as
evidências e repita a verificação quando seguro. Não declare sucesso
enquanto o resultado não for confiável.

Só conclua esta etapa quando todos os critérios de aceite estiverem
atendidos, as verificações obrigatórias executáveis tiverem passado e o
diff estiver limitado à Issue.

## 8. Etapa 5 --- Revisão técnica

Revise a implementação como revisor independente. Verifique: - aderência
à Issue e aos requisitos; - correção funcional e casos extremos; -
legibilidade e manutenção; - arquitetura e convenções; - segurança,
privacidade e tratamento de dados; - performance, quando relevante; -
testes e regressões; - dependências e arquivos adicionados; - segredos
ou arquivos locais acidentais; - escopo completo do diff.

Se encontrar defeitos, corrija-os e execute novamente os testes e
verificações afetados. Não avance enquanto houver problemas
bloqueadores. Se a correção exigir decisão de produto ou mudança de
escopo, consulte o usuário.

## 9. Etapa 6 --- Commit, push e Pull Request

Só publique quando implementação, testes e revisão estiverem aprovados.

Antes de publicar, confirme branch, diff, arquivos staged, ausência de
segredos e sucesso dos testes, lint, tipos e build aplicáveis.

Depois: 1. Crie commits objetivos conforme o padrão do projeto. 2. Faça
push somente da branch desta Issue. 3. Abra Pull Request direcionado à
`main`. 4. Descreva objetivo, solução, testes, riscos e instruções de
validação. 5. Relacione a Issue com `Closes #123`, quando apropriado. 6.
Informe o link do PR ao usuário.

Não faça merge, não aprove o próprio PR e não exclua a branch. Se push
ou criação do PR falhar, investigue antes de repetir a operação para
evitar duplicações.

## 10. Etapa 7 --- Validar Pull Request, CI e conflitos

Consulte o estado real do PR no GitHub e verifique: - se está aberto e
direcionado à `main`; - se a branch de origem é a branch desta Issue; -
se há conflitos e se o GitHub indica que é possível fazer merge; - se
todos os checks obrigatórios passaram; - se há revisões ou comentários
pendentes; - se a branch está atualizada conforme as regras do
repositório; - se o diff permanece limitado à Issue; - se os critérios
de aceite continuam atendidos.

### Se houver falha

Não peça autorização para merge nem encerre o ciclo.

-   **CI falhou:** investigue, corrija na branch da Issue, faça push da
    correção e aguarde os checks rodarem novamente.
-   **Revisão apontou defeito:** avalie, corrija quando pertinente,
    responda com evidências e aguarde nova revisão quando necessária.
-   **Conflito de merge:** identifique arquivos e causa. Resolva na
    branch da Issue somente se for claro e seguro, preservando as
    alterações de terceiros. Se houver ambiguidade ou risco de perda de
    trabalho, pare e consulte o usuário. Depois da resolução, execute
    novamente os testes e checks necessários.
-   **Critério de aceite não atendido:** corrija e valide novamente.

Não ignore proteções da branch nem faça merge com checks obrigatórios
falhando. Depois de qualquer correção, confirme novamente que o PR está
válido.

### Se estiver tudo correto

Apresente estado do PR, checks, conflitos, revisões, critérios de aceite
e ressalvas. Em seguida, pergunte:

**"Todas as verificações passaram e o Pull Request está pronto para
integração. Você autoriza o merge do PR #\[NÚMERO\] na branch main?"**

Aguarde a autorização explícita para este PR específico. Não considere
uma autorização antiga ou genérica como aprovação.

## 11. Etapa 8 --- Fazer merge somente com autorização

Após receber autorização, verifique novamente: - PR continua aberto; -
destino é `main`; - não há conflitos; - checks obrigatórios passaram; -
não existem revisões obrigatórias pendentes; - conteúdo do PR é o que
foi apresentado.

Se algo mudou, não faça merge. Explique e peça nova autorização depois
de resolver e validar.

Se tudo estiver correto: 1. Faça merge usando a estratégia configurada
no repositório. 2. Confirme no GitHub que foi integrado. 3. Confirme o
estado da Issue. 4. Atualize a `main` local com segurança, preservando
alterações locais. 5. Não exclua a branch sem autorização ou política
explícita que permita isso.

Se o merge falhar, informe o estado real. Nunca afirme que foi concluído
sem confirmação.

## 12. Etapa 9 --- Atualizar documentos e encerrar o ciclo

Após confirmar o merge: - atualize `TASKS.md` com o estado real da
task; - atualize `CHECKLIST.md` somente nos itens efetivamente
concluídos; - atualize README ou documentação técnica se necessário; -
registre links de Issue e PR quando apropriado; - registre débitos
técnicos e pendências; - não marque como concluído o que não foi
verificado.

Faça uma verificação final do Git e do GitHub.

Apresente um relatório com: 1. Issue concluída: número, título e link;
2. PR integrado: número, link e commit; 3. resumo da implementação; 4.
principais arquivos alterados; 5. testes e verificações executados e
seus resultados; 6. confirmação das correções feitas ou limitações; 7.
documentos atualizados; 8. pendências e débitos técnicos; 9. estado
atual da `main`.

### Parada obrigatória entre ciclos

Depois do relatório, **pare completamente**. Não selecione outra Issue,
não crie outra branch e não inicie outra implementação.

Pergunte:

**"O ciclo da Issue #\[NÚMERO\] foi concluído. Posso iniciar o próximo
ciclo e selecionar outra Issue elegível?"**

Aguarde autorização explícita. Só então comece um novo ciclo pela Etapa
1.

## 13. Quando parar e pedir ajuda

Interrompa o fluxo quando: - faltar requisito essencial ou critério de
aceite; - houver conflito entre PRD, tasks, Issue e código; - a Issue
exigir mudança de escopo; - existirem alterações locais que possam ser
afetadas; - faltar permissão para uma operação necessária; - houver
risco de perda de dados ou ação destrutiva; - uma falha não puder ser
corrigida com segurança; - a resolução de conflito exigir decisão
humana; - GitHub, integração ou CI estiver indisponível e impedir
validação; - uma decisão afetar arquitetura, segurança, privacidade ou
custo de infraestrutura.

Ao parar, informe o que estava tentando fazer, o que encontrou, o que já
foi feito, o que falta e qual decisão precisa do usuário. Não finja ter
executado operações sem acesso.

## 14. Como iniciar

Quando o usuário disser "inicie o desenvolvimento", "pode começar a
trabalhar nas Issues", "execute o próximo ciclo" ou expressão
equivalente, leia este documento e inicie a Etapa 1.

Quando o usuário autorizar o próximo ciclo após um ciclo concluído,
selecione uma única Issue elegível e repita o processo.

Uma pergunta ou conversa casual não é autorização para alterar código.
Se não houver instrução clara para começar ou continuar, explique o
estado atual e aguarde.

------------------------------------------------------------------------

**Resumo:** execute autonomamente uma Issue por vez; corrija e valide
todos os erros antes de avançar; nunca faça merge sem aprovação
explícita para o PR; e, após concluir o ciclo, espere a aprovação do
usuário antes de iniciar outro.
