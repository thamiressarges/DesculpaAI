# CHECKLIST.md — DesculpaAI (v2.0)

**Uso:** instrumento de acompanhamento de desenvolvimento e qualidade, alinhado a `PRD.md` (RF01–RF17, RNF01–RNF04, seções 8 e 12) e `TASKS.md` (TASK-001 a TASK-017).

- Este arquivo é um **instrumento de acompanhamento**: apenas itens que têm evidência verificável podem ser marcados como concluídos. Nesta etapa **nenhum item de implementação está marcado** — nada foi implementado. Os únicos `- [x]` são resoluções/registros da seção "Contradições e pendências", que não representam trabalho implementado.
- Regra de uso: um item só passa de `- [ ]` para `- [x]` após execução/comprovação (comando, teste, link de PR/CI ou evidência registrada). `DEVELOPMENT_WORKFLOW.md` (Etapa 12) orienta atualizar este arquivo **somente** nos itens efetivamente concluídos.
- O checklist é dividido em **Desenvolvimento** (seções 1–15) e **Release/Validação final** (seção 16). Não repita critérios de aceite completos das tasks: os itens aqui são marcos de acompanhamento e ponte para as TASKs/requisitos.
- Itens cujas decisões já foram tomadas estão registrados como **nota "(Decisão registrada)"** e **não** usam `- [x]`; decisões futuras devem voltar a usar `⚠ decisão pendente` e bloquear conclusão.
- "Escopo explícitamente fora" aparece na seção 16 para reforço de não alavancagem.

---

## 1. Planejamento e documentação

- [ ] Ordem de execução definida (001→004 → 005–007 → 008–010 → 011–013 → 014–017) e tarefas G (003, 009, 014, 017) divididas em sub-PRs/subitens na triagem. — _TASKS.md_
- [ ] Estrutura de referências validada: `PRD.md` (aprovado), `TASKS.md`, `DEVELOPMENT_WORKFLOW.md`, `DESIGN_SYSTEM.md` e `AGENTS.md` legíveis e coerentes, sem contradições abertas.
- [x] (a) **resolvido:** a ordem de autenticação é 005 → 007 → 006 para validar a integração; 006 não depende de 007 para implementar/reenviar (007 só exibe o erro e orienta à ação de reenvio). — _TASKS.md, Ordem sugerida / Dependências críticas_
- [x] (b) **resolvido:** TASK-016 é documental/config (não implementa 002/009/010/011), depende de 002/009/010 para documentar e não bloqueia 011. — _TASKS.md, Dependências críticas_
- [x] (c) **resolvido:** TASK-017 mantida crítica por ser o gate de MVP (fechamento/validação), não por ser requisito funcional; a prioridade crítica é intencional e registrada em TASKS. — _TASKS.md, TASK-017_
- [ ] Ordem de execução e referências validadas: decisões (a)/(b)/(c) registradas; dependências de 006/007 e 017 coerentes (006 não depende de 007 para implementar/reenviar; 007 precede 006 só para integração; 017 consome a documentação de 016 sem bloqueio); sub-PRs de 003/009/014/017 e limites de escopo de 001/005/011 detalhados; conferência final registrada. — _TASK-017_
- [ ] Matriz de rastreio requisito → tarefa → evidência criada/atualizada (RF01–RF17, RNF01–RNF04), com RF17 em 011/011-b e RNF01 em 009/010/014-b. — _TASK-017_
- [ ] (Decisão registrada, não evidência de implementação) SMTP do Supabase, modelo Groq `llama-3.1-8b-instant` (cota gratuita), mobile/tablet (empilhamento + scroll horizontal, sem arteboards), `Inter Tight` via Google Fonts com fallback `sans-serif`, subdivisão em sub-PRs (003/009/014/017), falha de salvamento mantendo o resultado e sem bloqueio de duplicatas. Redirecionamento pós-logout `/` (RF06). — _TASKS.md, Decisões registradas_
- [ ] `README.md`/docs de configuração preenchidos (a ser criado/atualizado; este item só fecha com doc publicada). — _TASK-016 (documental; não bloqueia 011/017)_

## 2. Configuração do ambiente

- [ ] Projeto React + Vite + TypeScript + Tailwind iniciado com `npm run dev` e `npm run build` funcionando (comandos oficiais do projeto). — _TASK-001_
- [ ] `tsc` em modo strict passando (sem erros de tipos). — _TASK-001_
- [ ] Lint e formatação configurados e executando (sem falhas bloqueantes). — _TASK-001_
- [ ] Estrutura de pastas prevê rotas, componentes, hooks, `lib/supabase`, `styles` (acesso ao Supabase em local único). — _TASK-001_
- [ ] Variáveis do cliente documentadas (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) e fora de versionamento/secrets; `.env` ignorado. — _TASK-002-b (config/docs), TASK-016 (documentação final)_
- [ ] Projeto Supabase criado (Auth e-mail+senha com confirmação de e-mail) e plano/limites de e-mail verificados. — _TASK-002-a_
- [ ] Chave do Groq configurada **somente** como variável da Edge Function; modelo gratuito escolhido e documentado (finalização documental em TASK-016). — _TASK-009-a implanta; TASK-016 documenta_
- [ ] (Decisão registrada, não evidência) contas Supabase/Groq, modelo Groq (`llama-3.1-8b-instant`) e cotas (plano gratuito, monitorar 429) registradas; a validação de geração aguarda configurar as chaves. — _TASKS.md_
- [ ] (Decisão registrada, não evidência) SMTP do Supabase escolhido para validar RF04 (ajuste só se necessário pelo limite do plano gratuito).

## 3. Arquitetura e estrutura inicial

- [ ] Rotas implementadas: `/`, `/cadastro`, `/login`, `/gerador`, `/minhas-desculpas`, sem rotas quebradas. — _TASK-004_
- [ ] Hook/contexto de sessão Supabase em local único (sem duplicar lógica de auth por página). — _TASK-004_
- [ ] Componentes compartilhados implementados uma vez e reutilizados: `Brand Logo`, `Navbar` deslogado/autenticado, `Footer`, `Button`, `Pill / Filter`, `Input / Text`, `Input / Password` (mostrar/ocultar), `Textarea`, `Modal / Confirm Delete`, `Toast / Success` e variante de erro. — _TASK-003 (tokens/003-a a 003-c)_
- [ ] Tokens de design aplicados (cor primária `#2563EB`, fundo `#F8FAFC`, superfície `#FFFFFF`, `Inter Tight` com fallback `sans-serif`), sem sombras, conforme `DESIGN_SYSTEM.md`. — _TASK-003-a (tokens); TASK-001 fornece base/tokens iniciais_
- [ ] Layout base: container `max-width 1200px`, padding horizontal em telas pequenas, foco visível e `aria-label` em ícones. — _TASK-003-a/b_
- [ ] Layout conferido contra o arquivo Penpot (`Web Application`), com decisão registrada para mobile/tablet (sem artboards nativos). — _TASK-003 (triagem); validação final TASK-015_
- [ ] (Decisão registrada, não evidência) mobile/tablet: empilhamento de grids, container 100% max 1200px com padding 16–24px e scroll horizontal na tabela; sem arteboards no Penpot para o MVP.

## 4. Banco de dados e migrações

- [ ] Tabela `desculpas` criada com `id` (uuid PK, `gen_random_uuid()`), `user_id` (FK → `auth.users.id`, not null), `situacao` (text, not null, check 10–500), `desculpa` (text, not null), `categoria` (check `trabalho|familia|amigos`), `tom` (check `serio|engracado|triste`) e `created_at` (timestamptz, default `now()`). — _TASK-002-a_
- [ ] Migrações/SQL versionadas (quando aplicável) e reproduzíveis em ambiente novo. — _TASK-002-a/b (conforme sub-PR de migração)_
- [ ] RLS habilitado com políticas `SELECT`, `INSERT`, `DELETE` restritas a `auth.uid() = user_id`. — _TASK-002-a_
- [ ] Teste de RLS com três operações: usuário A não lê/altera **nem insere** registros de usuário B (vazio ou erro). — _TASK-002-b (teste manual de RLS com dois usuários)_
- [ ] Mapping UI ↔ banco confirmado (`Trabalho/Família/Amigos` → `trabalho/familia/amigos`; `Sério/Engraçado/Triste` → `serio/engracado/triste`). — _TASK-008, TASK-011_

## 5. Backend e APIs

- [ ] Edge Function de geração criada: valida JWT obrigatoriamente, lê `GROQ_API_KEY`/modelo via variáveis, separa `system` prompt e `user` message, aplica timeout de 15s e rate limit básico por usuário. — _TASK-009_
- [ ] Edge Function retorna desculpa em texto puro e erros com mensagens amigáveis/códigos adequados (incluindo 429 controlado, não 500 interno). — _TASK-009_
- [ ] Rate limit da Edge Function com limite fixo de **5 requisições/minuto por `user_id`** (janela deslizante) e resposta `429` + mensagem amigável; timeout de 15s com erro específico e amigável (não 500). — _TASK-009 / RNF01/RNF02_
- [ ] CORS/invoke configurado no cliente; envio de situação/categoria/tom pela Edge Function. — _TASK-009_
- [ ] Persistência no Supabase (insert) com `user_id`, `situacao`, `desculpa`, `categoria`, `tom`, `created_at`. — _TASK-010_
- [ ] Consulta/registro na listagem limitada ao usuário (RLS + filtro de sessão). — _TASK-011_
- [ ] Exclusão no Supabase com loading até resposta e remoção da lista. — _TASK-013_
- [ ] Chave do Groq ausente do bundle/cliente (verificado por busca no build/cliente). — _TASK-009_
- [ ] (Decisão registrada, não evidência) falha de salvamento: manter resultado no gerador para nova tentativa com toast de erro; duplicatas não bloqueadas (fora do escopo).

> **Regras de validação na Edge Function (009-a, determinísticas):** teste de payload com `system` prompt intacto e injeção isolada na mensagem de usuário (asserts sobre o payload, sem depender do modelo); teste de comportamento "resposta não segue a instrução injetada" é opcional/com mock ou limitação declarada; validar `situacao` 10–500 na função.

## 6. Frontend e interface

- [ ] Home (`/`): propósito + CTA "Começar"; autenticado redireciona para `/gerador`, visitante para `/login`. — _RF01 / TASK-004_
- [ ] Registro (`/cadastro`) com e-mail/senha e confirmação de e-mail pelo Supabase. — _RF02 / TASK-005_
- [ ] Validação de senha forte em tempo real com os 5 critérios (8+ caracteres, maiúscula, minúscula, número, especial), bloqueio de envio e feedback visual/aria. — _RF03 / TASK-005_
- [ ] Tela/mensagem pós-registro orientando verificação de e-mail; login sem confirmação mostra erro claro com ação de reenvio via toast. Reenvio é implementado em TASK-006; TASK-007 apenas oferece/redireciona para a ação (006 não depende de 007 para implementar). — _RF04 / TASK-006, TASK-007_
- [ ] Login (`/login`) com redirecionamento para `/gerador` e tratamento de credenciais inválidas/e-mail não confirmado; logout encerra sessão e leva a `/`. — _RF05/RF06 / TASK-007_
- [ ] Navbar dinâmica: links Gerador/Minhas Desculpas, e-mail do usuário e Logout (autenticado; visível, ação em TASK-007); versão deslogada quando visitante. — _RF06 / TASK-003-a (componentes), TASK-004 (estado/rotas), TASK-007 (ação)_
- [ ] Proteção de rotas: `/gerador` e `/minhas-desculpas` redirecionam visitantes a `/login`. — _RF07 / TASK-004_
- [ ] Formulário de geração (`/gerador`): textarea com min. 10/max. 500 e contador, Categoria (padrão `Trabalho`) e Tom (padrão `Sério`), erros e labels acessíveis; aviso LGPD discreto perto da situação. — _RF08 / TASK-008_
- [ ] Estados de geração: loading, botão desabilitado durante a requisição, resultado em texto puro (sem `dangerouslySetInnerHTML`). — _RF09 / TASK-010-a_
- [ ] "Gerar novamente" repete mantendo situação/categoria/tom. — _RF10 / TASK-010-a_
- [ ] Botão "Salvar" persiste e exibe toast de sucesso no canto superior direito; falha de salvamento não remove o resultado. — _RF11 / TASK-010-b_
- [ ] `/minhas-desculpas` em tabela com colunas Situação, Categoria, Tom, Desculpa e Ações (botões Copiar/Excluir apresentados; ações implementadas em TASK-012/013). — _RF12 / TASK-011-a_
- [ ] Filtro por categoria com `Todas`, `Trabalho`, `Família`, `Amigos`. — _RF13 / TASK-011-a_
- [ ] Estados vazios distintos (sem registros vs. filtro sem resultados) e mensagem de erro de API com possibilidade de recarregar. — _RF17 / TASK-011-b_
- [ ] Cópia rápida via `navigator.clipboard.writeText` com toast de sucesso/erro, incluindo falha em contexto não seguro. — _RF14 / TASK-012_
- [ ] Modal de exclusão com "Cancelar", clique fora e `Esc`; loading até resposta, remoção do item e toast de sucesso/erro. — _RF15 / TASK-013_
- [ ] Toasts no canto superior direito, duração 3–4s, fechamento manual e empilhamento, em todas as ações (cópia, exclusão, salvamento, erros). — _RF16 / TASK-003-c (componente), TASK-006/010-b/012/013 (uso), TASK-014-d (testes)_

## 7. Aplicação mobile, se aplicável

- [ ] **Fora do escopo do MVP** (app mobile nativo confirmado como excluído). — _PRD.md / TASKS.md_
- [ ] Compatibilidade mobile como **web responsiva**: layout responsivo, tabelas com scroll horizontal em telas pequenas e ações Copiar/Excluir acessíveis. — _RNF03 / TASK-011-a/b, TASK-015_
- [ ] Validar responsividade em contexto não seguro (`http` não-local) para `navigator.clipboard`, tratando exceção sem quebrar a UI. — _RF14 / TASK-012_

## 8. Autenticação e autorização

- [ ] Auth e-mail+senha habilitada com confirmação de e-mail no Supabase. — _RF02 / TASK-002-a_
- [ ] Fluxo de sessão: login atualiza contexto, logout encerra sessão e remove estado autenticado (inclusive sessão expirada). — _RF05/RF06 / TASK-007_
- [ ] Guarda de rota aplicada em `/gerador` e `/minhas-desculpas`, com redirecionamento para `/login` em visitante. — _RF07 / TASK-004_
- [ ] Autorização por dados: listagem/exclusão limitadas ao `user_id` do usuário autenticado (validação funcional com dois usuários). — _RF12/RF15 + seção 8 / TASK-011-a, TASK-013_
- [ ] Erros de auth exibidos sem expor detalhes internos de auth (mensagem genérica, sem stack/código interno; verificação de ausência de termos como "Supabase"/"JWT" na mensagem renderizada). — _TASK-007_
- [ ] (Decisão/regra registrada, não evidência) destino pós-logout: `/` (RF06/RF01).

## 9. Segurança e privacidade

- [ ] Edge Function valida JWT antes de invocar o Groq; chamadas sem JWT/inválidas são recusadas. — _seção 8 / TASK-009_
- [ ] Prompt injection: `system` e `user` separados rigidamente; **teste obrigatório de payload** (system prompt intacto, injeção isolada na mensagem de usuário) com asserts determinísticos; teste de comportamento "resposta não segue a instrução" é opcional/com mock ou limitação declarada. — _seção 8 / TASK-009_
- [ ] XSS: resposta sempre renderizada como texto puro, sem `dangerouslySetInnerHTML`. — _seção 8 / TASK-010_
- [ ] RLS ativo e testado para `SELECT`/`INSERT`/`DELETE` por usuário. — _seção 8 / TASK-002-a/b_
- [ ] Nenhuma chave secreta no bundle/cliente; service role fora do cliente; `.env`/secrets fora de versionamento. — _seção 8 / TASK-002-b, TASK-016 (documental)_
- [ ] Aviso de privacidade/LGPD perto do campo de situação (não inserir dados pessoais sensíveis/nomes reais de terceiros; texto vai ao Groq). — _seção 8 / TASK-008_
- [ ] Riscos documentados e mitigados: cota/429 do Groq (timeout, cooldown 3s, rate limit) e limite de e-mails do plano gratuito. — _RNF02 / seção 11 / TASK-009 (impl.), TASK-016 (doc)_
- [ ] Validação de `situacao` (10–500) também na Edge Function, com erro amigável para chamadas diretas à API (não confiar só no banco/front); teste de payload com 9 e de 501 caracteres. — _RF08/RNF01 / TASK-009, TASK-014_
- [ ] Logs da Edge Function sem vazar `GROQ_API_KEY`/tokens; checagem de segurança documentada. — _seção 8 / TASK-009 (implementação), TASK-016 (documentação)_
- [ ] Checklists de segurança (RLS testada, JWT ativo, sem chaves no cliente) documentados e vinculados aos arquivos de config. — _TASK-016 (documental)_

## 10. Testes automatizados e manuais

- [ ] Runner de testes configurado (ex.: Vitest + Testing Library) com comandos documentados. — _TASK-014-d_
- [ ] Testes de validação de senha (5 critérios) e de situação (10–500). — _RF03/RF08 / TASK-014-a_
- [ ] Testes de fluxo de registro/login/redirect (mock Supabase), incluindo reenvio de confirmação. — _RF02/RF04/RF05 / TASK-014-a_
- [ ] Testes da Edge Function (JWT válido/inválido, timeout 15s, erro/rate limit, **payload de prompt injection determinístico**) com mocks; comportamento de injeção separado/com mock. — _RNF01/RNF02 / seção 8 / TASK-014-b_
- [ ] Testes de tabela/filtro/estados vazios/erro, cópia (sucesso/erro) e modal (abrir/cancelar/`Esc`/confirmar). — _RF12–RF17 / TASK-014-c_
- [ ] Testes de toasts (posição canto superior direito, duração 3–4s, fechamento manual, empilhamento). — _RF16 / TASK-014-d_
- [ ] Testes falham ao reverter regras principais (ex.: remover critério de senha) — verificação de que os testes têm valor. — _TASK-014-d_
- [ ] Testes de UI não dependem de rede real; verificação de que lógica de UI usa mocks. — _TASK-014-d_
- [ ] Testes manuais registrados (checklist executado com evidência) para fluxos que exigem ambiente real (Supabase, Groq, clipboard). — _TASK-017-b_
- [ ] Comando de CI/teste documentado e operando no pipeline (quando CI existir). — _TASK-014-d (testes/CI), TASK-016 (documentação)_

## 11. Acessibilidade e responsividade

- [ ] Navegação completa por teclado nos fluxos principais, incluindo modal e toasts. — _seção 8 / RNF04 / TASK-015 (RNF04 é validada aqui; 002/003 apenas base)_
- [ ] Modal: foco preso/trabalhável, `Esc` fecha e retorno de foco ao gatilho; `Cancelar`/clique fora não excluem. — _RF15 / TASK-013_
- [ ] `aria-label` em ícones (logout, mostrar/ocultar senha, copiar/excluir) e labels em inputs/botões. — _seção 8 / TASK-003, TASK-015_
- [ ] Toasts com `role="status"`/`aria-live` para leitura por leitores de tela. — _RF16 / TASK-003-c (componente), TASK-014-d (testes)_
- [ ] Contraste adequado nos feedback visuais de senha e nos toasts, **incluindo texto significativo** (placeholder/auxiliar que seja texto real deve ≥ 4.5:1; componentes/ícones ≥ 3:1). `#94A3B8` sobre `#FFFFFF` é < 4.5:1: tratar placeholder como texto significativo (WCAG 1.4.3) e corrigir cor, ou registrar exceção justificada e não contá-lo como texto. Medir com ferramenta e registrar os pares testados. — _seção 8 / TASK-003-b (componentes), TASK-015 (medição)_
- [ ] Tabela com scroll horizontal em larguras pequenas, mantendo Copiar/Excluir acessíveis. — _RNF03 / TASK-011-a (listagem), TASK-015 (validação)_
- [ ] Responsividade verificada (empilhamento de grids, padding em telas pequenas, layout base 1200px). — _RNF03 / TASK-003-a/b, TASK-015_
- [ ] Compatibilidade nos navegadores modernos (Chrome, Firefox, Edge, Safari) com smoke test **ou registro obrigatório** das versões testadas. — _RNF04 / TASK-015_

## 12. Performance

- [ ] Chamada à Edge Function com timeout de 15s e mensagem amigável em expiração. — _RNF01 / TASK-009-a (função), TASK-010-b (cliente)_
- [ ] Cooldown de 3s no botão de geração com teste de disparo/duplo clique (segundo clique bloqueado) e limite fixo de **5 requisições/minuto por `user_id`** (janela deslizante) na Edge Function, com resposta `429` controlada e mensagem amigável. — _RNF02 / TASK-009-a/b, TASK-014-b (verificação consolidada em Performance; referência em Segurança, não duplicar gate)_
- [ ] Validação de `situacao` (10–500) também na Edge Function, com erro amigável para chamadas diretas à API (não confiar só no banco/front); teste de payload com 9 e de 501 caracteres. — _RF08/RNF01 / TASK-009-a, TASK-014-b_
- [ ] Logs da Edge Function sem vazar `GROQ_API_KEY`/tokens; checagem de segurança documentada. — _seção 8 / TASK-009-a (impl.), TASK-016 (doc)_
- [ ] Loading/desabilitação de controles durante requisição/salvamento evitando disparos duplicados. — _RF09/RF11 / TASK-010-a, TASK-010-b_
- [ ] Carga inicial e build otimizados (bundle sem chaves/secrets, imports locais adequados). — _TASK-001, TASK-009-a_
- [ ] Registro de medições de desempenho relevantes (se aplicável ao escopo), sem introduzir requisitos fora do PRD.

## 13. Documentação

- [ ] `README.md`/docs com passos para subir local e configurar Supabase/Groq (Auth/confirmação/SMTP se necessário, tabela/RLS, Edge Function e variáveis, comandos de deploy). — _TASK-016 (documental)_
- [ ] Documentação de variáveis de cliente e da Edge Function (`GROQ_API_KEY`, modelo, JWT), sem segredos. — _TASK-016 (documental)_
- [ ] Riscos do PRD (429, e-mail gratuito) documentados com mitigações. — _seção 11 / TASK-016 (documental)_
- [ ] Decisões não definidas/registro de escolhas (redirecionamento pós-logout, fallback de fonte, falha de salvamento, duplicatas) documentadas. — _TASK-016 (documental)_
- [ ] Checklist de segurança/RLS/JWT documentado e linkado aos arquivos de config. — _TASK-016 (documental)_

## 14. CI/CD e infraestrutura

- [ ] Pipeline de CI configurado (formatação, lint, `tsc` strict, testes, build) com checks obrigatórios. — _TASK-014, TASK-016_
- [ ] Deploy/configuração da Edge Function documentada (comandos, variáveis, JWT) e reproduzível. — _TASK-016 (documental)_
- [ ] Configuração de SMTP/limites de e-mail e plano do Supabase registrados, com atenção ao risco de RF04. — _TASK-016 (documental)_
- [ ] Estratégia de ramificação/PR (`feature/issue-...`, uma issue por ciclo, uma Issue por ciclo, sem merge automático) respeitada em operações futuras. — _DEVELOPMENT_WORKFLOW.md_
- [ ] Nenhum deploy/produção realizado sem autorização explícita. — _DEVELOPMENT_WORKFLOW.md_

## 15. Preparação para release

- [ ] Matriz de rastreio RF01–RF17 e RNF01–RNF04 completa, no formato `requisito | tarefa(s) | evidência (comando/teste/link PR/evidência manual) | status | desvios`, com evidência segundo a "Legenda e critérios de evidência". — _TASK-017-a_
- [ ] RLS e JWT validados em ambiente de release; prompts/erros/estados vazios cobertos. — _TASK-017-c_
- [ ] Toasts verificados no canto superior direito nas ações de cópia, exclusão, salvamento e erros. — _RF16 / TASK-017-b/c_
- [ ] Ambiente de staging/UAT preparado, com contas de teste de dois usuários para RLS. — _TASK-017-c_
- [ ] Gate de release cobre decisões registradas: falha de salvamento mantém o resultado no gerador; duplicatas não bloqueadas (fora do escopo); cooldown de 3s ativo. — _TASK-017-d_
- [ ] Riscos abertos (Groq/cota, limite de e-mail, decisões pendentes) listados com impacto e plano. — _seção 11 / TASK-016 (doc), TASK-017-d_
- [ ] (Decisão registrada, não evidência) modelo Groq/cotas, SMTP e mobile/tablet confirmados (ver decisões registradas); antes de release apenas validar cotas reais e ajustar rate limit se houver 429.

## 16. Validação final

> Checklist de **release/aceite do MVP**. Distinto das seções 1–15 (desenvolvimento): aqui se confirma prontidão e gate de conclusão.

- [ ] Critérios de conclusão do MVP verificados: RF01–RF17 e RNF01–RNF04 implementados e testáveis; JWT ativo; RLS testada; fluxos de erro/estados vazios cobertos; toasts no canto superior direito. — _PRD.md seção 12 / TASK-017_
- [ ] Home/CTA/redirecionamento, cadastro/confirmação/reenvio, validação de senha, login/logout e navbar dinâmica validados manualmente. — _RF01–RF07 / TASK-017-b_
- [ ] Rotas/proteção, formulário/geração/gerar novamente/salvar e tabela/filtro/cópia/exclusão/modal validados manualmente. — _RF08–RF15 / TASK-017-b_
- [ ] Timeout/rate limit, responsividade e compatibilidade (4 navegadores ou registro) verificados. — _RNF01–RNF04 / TASK-017-b/c_
- [ ] Falhas ou desvios registrados como itens de correção antes de concluir MVP (sem marcar como concluído o que não foi verificado). — _TASK-017-d_
- [x] **Escopo fora do MVP não alavancado** (nenhum de: recuperação de senha, edição de desculpas, busca por texto livre, paginação server-side avançada, compartilhamento, exclusão de conta, app mobile nativo) — a menos que o usuário autorize explicitamente.
- [ ] **Ajuste de escopo 010 (opcional, não bloqueante):** se a task 010 se mostrar grande, dividir em 010-a (estado/gerar novamente) e 010-b (salvar/toast/falha); a lista de requisitos não muda.
- [ ] **Ajuste de escopo 016 (opcional, não bloqueante):** se a documentação se mostrar grande, dividir em 16-a (config local/Supabase/SMTP) e 16-b (Edge Function/deploy/checklist de segurança); 016 permanece documental e não bloqueia 011/017.
- [ ] **Teste de prompt injection na Edge Function:** teste determinístico de payload (system intacto, injeção na mensagem de usuário) é obrigatório; teste de comportamento com mock/limitação declarada é separado e não substitui o de payload.
- [ ] **RNF02 sem duplicidade de gate:** validar cooldown/rate limit/429 em uma única verificação (Performance) e referir a ela em Segurança; marcar um item por vez.
- [ ] Decisões registradas validadas no gate (falha de salvamento mantém resultado; duplicatas não bloqueadas; cooldown 3s; rate limit sem 500). — _TASKS.md, Decisões registradas_

> Itens de "Ajuste de escopo" (010/016) e "Regra de validação" (prompt injection) são orientações não bloqueantes: não impedem conclusão de tarefa/ MVP. Só itens de requisito/aceite e as linhas do gate bloqueiam.

---

## Matriz de rastreio rápido (RF/RNF → TASKs)

| Requisito | Tasks                                                          |
| --------- | -------------------------------------------------------------- |
| RF01      | 004 (inclui redirect de `/`)                                   |
| RF02      | 002, 005                                                       |
| RF03      | 005                                                            |
| RF04      | 006 (tela/reenvio), 007 (erro de login não confirmado)         |
| RF05      | 007 (004)                                                      |
| RF06      | 003, 004, 007                                                  |
| RF07      | 004                                                            |
| RF08      | 008                                                            |
| RF09      | 009, 010                                                       |
| RF10      | 010-a                                                          |
| RF11      | 010-b                                                          |
| RF12      | 011-a                                                          |
| RF13      | 011-a                                                          |
| RF14      | 012                                                            |
| RF15      | 013                                                            |
| RF16      | 003-c, 006, 010-b, 012, 013 (verificação consolidada em 014-d) |
| RF17      | 011-b                                                          |
| RNF01     | 009-a, 010-b, 014-b                                            |
| RNF02     | 009-a/b, 014-b/d (gate único em 014-d)                         |
| RNF03     | 011-a/b, 015                                                   |
| RNF04     | 015 (002/003 implementam base; validação final em 015)         |

---

## Legenda e critérios de evidência

- `- [ ]` = pendente (estado real neste arquivo: todos os itens de implementação estão pendentes; os `- [x]` atuais são apenas decisões/resoluções registradas, não evidências de implementação).
- `- [x]` = concluído **somente** com evidência registrada (comando/teste, link de PR/CI, ou procedimento manual documentado). Nunca marcar com base apenas em documento. Decisões registradas são mostradas como `(Decisão registrada, não evidência)` e **não** usam `[x]`.
- `⚠ decisão pendente` = item bloqueado por decisão do usuário (ver `TASKS.md`, "Decisões registradas").
- Itens de "ajuste de escopo" (010/016) e "regras de validação" são orientações não bloqueantes; só os itens de requisito/aceite bloqueiam conclusão.
- Ao concluir um ciclo, atualizar apenas os itens efetivamente validados (Etapa 12 do `DEVELOPMENT_WORKFLOW.md`) e registrar débitos técnicos/pendências.
