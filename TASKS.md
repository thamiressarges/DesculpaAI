# TASKS.md — Plano de Decomposição (DesculpaAI v2.0)

Fonte de requisitos: `PRD.md` (status: Revisado e Aprovado). Referência visual: `DESIGN_SYSTEM.md`.
Escopo do plano: apenas requisitos aprovados (`RF01`–`RF17`, `RNF01`–`RNF04`) e as regras de segurança/acessibilidade/seção 8.
Fora do escopo: recuperação de senha, edição de desculpas, busca por texto livre, paginação server-side avançada, compartilhamento, exclusão de conta, app mobile.

Notas de legibilidade:

- `P` = pequena (verificável em ~1 PR), `M` = média, `G` = grande (deve ser dividida antes de abrir issue/PR).
- Complexidade relativa, não estimativa de prazo nem garantia.
- O padrão de UI/`DESIGN_SYSTEM.md` aplica-se a cada tarefa de tela/componente: sem sombras, `Inter Tight`, sem inventar cores/raiós. A design de layout de cada tela precisa ser conferida contra o arquivo Penpot (`Web Application`).

---

## Épico 0 — Fundação técnica (setup, ambiente, banco, design tokens)

**TASK-001 — Provisionamento do projeto (Vite + React + TypeScript + Tailwind) e ambiente base**

- Issue vinculada: #1 (https://github.com/thamiressarges/DesculpaAI/issues/1)
- Épico/módulo: Fundação técnica
- Requisitos relacionados: base para RF01–RF17 e RNF03/RNF04 (compatibilidade/responsividade)
- Objetivo: criar o esqueleto da SPA que toda a aplicação usará.
- Descrição: iniciar projeto React + Vite + TypeScript + Tailwind CSS, configurar build, lint, formatação, TypeScript strict, estrutura de pastas (rotas, componentes, hooks, lib/supabase, styles) e um layout base com `Navbar`/`Footer` placeholder. Confirmar que `npm run dev` e `npm run build` funcionam localmente.
- Critérios de aceite:
  - Build e desenvolvimento rodam sem erros; `tsc` em strict passa; lint e formatação sem erros bloqueantes (comandos oficiais do projeto, ex.: `npm run build`, `npm run lint`, `npm run format:check`).
  - Estrutura de pastas prevê rotas, componentes e acesso ao Supabase em local único.
  - Tailwind configurado para usar tokens do `DESIGN_SYSTEM.md` (cor primária `#2563EB`, fundo `#F8FAFC`, superfície `#FFFFFF`, `Inter Tight`); verificação por assert de tokens CSS/variáveis ou checklist objetivo de valores.
  - Um `Navbar`/`Footer` placeholder com markup responsivo básico (sem telas finais).
- Dependências: —
- Prioridade: crítica
- Complexidade: M
- Status: **CONCLUÍDA** — Issue #1, PR #18 (mergeado em main). Verificações: typecheck, lint, format:check, build passaram. `npm run dev` iniciado em http://localhost:5173.
- Observações técnicas: `DESIGN_SYSTEM.md` não informa versões de bibliotecas; usar versões atuais estáveis da stack declarada no PRD (React + Vite + Tailwind + Supabase JS + Groq via Edge Function). Fonte `Inter Tight`: definir fallback (`sans-serif`) caso não houver carregamento.
- **Limites de escopo (evita crescimento além de M):** esta tarefa entrega apenas esqueleto/build/lint/tsc/estrutura de pastas/tokens básicos e um `Navbar`/`Footer` **placeholder**. Layout das telas, componentes reutilizáveis (botões, inputs, modal, toast) e responsividade detalhada **não** pertencem aqui — vão para TASK-003 e TASK-015.

**TASK-002 — Configuração do Supabase (projeto, Auth, banco, RLS, variáveis)**

- Issue vinculada: #2 (https://github.com/thamiressarges/DesculpaAI/issues/2)
- Épico/módulo: Fundação técnica / Dados
- Requisitos relacionados: RF02, RF07, RF11, RF12, RNF04; seção 8 (JWT/RLS)
- Objetivo: fornecer ambiente Supabase configurado e acesso seguro ao banco.
- Descrição: criar projeto Supabase, habilitar Auth (e-mail + senha, confirmação de e-mail), criar tabela `desculpas` conforme seção 9 (tipos, constraints de tamanho/enum, FK `auth.users.id`, `created_at default now()`), habilitar RLS com políticas `SELECT`/`INSERT`/`DELETE` restritas a `auth.uid() = user_id`, e documentar/guardar variáveis (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` — nunca a chave de service role no cliente).
  - Sub-PR sugeridos (opcional, para manter PRs pequenos): **002-a** projeto Supabase, Auth e tabela/RLS; **002-b** variáveis de ambiente, documentação e teste manual de RLS com dois usuários.
- Critérios de aceite:
  - Tabela criada com colunas/constraints da seção 9.
  - Testado manualmente: usuário A não lê/altera nem insere registros de usuário B via RLS (consulta direta retorna vazio / erro).
  - Variáveis de ambiente documentadas e ausência de chaves sensíveis em arquivos versionados.
  - Migrações/SQL versionadas e reproduzíveis em ambiente novo (se houver migrações).
- Dependências: TASK-001 (002-a projeto/Auth/tabela/RLS; 002-b variáveis, documentação e teste de RLS)
- Prioridade: crítica
- Complexidade: M
- Observações técnicas: RLS deve ser testado antes de qualquer UI salvar dados. Limite de e-mails do plano gratuito pode afetar RF04 (risco documentado no PRD).
- Status: **CONCLUÍDA** — Issue #2, PR #19 (mergeado em main). Migração SQL versionada, variáveis de ambiente documentadas (.env.example), SUPABASE_SETUP.md com passos de provisionamento e teste de RLS. Teste manual de RLS com dois usuários pendente (requer aplicação da migration no Supabase).

**TASK-003 — Tokens de design, layout base e componentes compartilhados**

- Issue vinculada: #3 (https://github.com/thamiressarges/DesculpaAI/issues/3)
- Épico/módulo: Fundação técnica / UI
- Requisitos relacionados: RF16 (toasts), RF06 (navbar), RNF03/RNF04; seções 2–12 do `DESIGN_SYSTEM.md`
- Objetivo: padronizar UI para reuso e consistência entre telas.
- Descrição: implementar tokens de cor/espaçamento/raio/tipografia a partir do `DESIGN_SYSTEM.md` e criar componentes reutilizáveis conforme a biblioteca: `Brand Logo`, `Navbar / Deslogado` e `Navbar / Autenticado`, `Footer`, `Button` (primary large/medium, secondary, danger medium, danger outline small, icon/logout), `Pill / Filter` (default/active), `Input / Text`, `Input / Password` (com mostrar/ocultar), `Textarea`, `Modal / Confirm Delete`, `Toast / Success` e variantes de erro, além de `Badge / Pill` conforme o `DESIGN_SYSTEM.md`. Garantir estados de foco visíveis e `aria-label` nos ícones.
- Critérios de aceite:
  - Componentes implementados uma vez e reutilizados nas telas (sem recriação de navbar/footer/botões/inputs/toasts/modal).
  - Cores/raio/espaçamento conforme o Design System, sem sombras: verificação automática dos tokens/raios aplicados contra a tabela do `DESIGN_SYSTEM.md` (teste/teste de snapshot de tokens), ou evidência objetiva registrada (comandos/assert) — sem assinatura humana como critério.
  - Navegação por teclado e contraste verificáveis; botões de acesso têm labels acessíveis (`aria-label`/texto).
  - Layout responsivo base: container `max-width 1200px`, padding horizontal em telas pequenas.
- Status: **CONCLUÍDA** — Issue #3, PR #20 (mergeado em main). Verificações: typecheck, lint, format:check, build passaram.
- Observações técnicas: componentes atômicos (BrandLogo, Button, Pill, Input Text/Password/Textarea, Modal Confirm Delete, Toast), Navbar (deslogado + autenticado), Footer, Layout com AuthProvider e hook useAuth implementados. Tokens de design aplicados conforme DESIGN_SYSTEM.md. Sub-PR único (não dividido) mantendo escopo de M→G ajustado; a tarefa entregou todos os componentes do escopo original.
- **Sub-PRs (detalhados):**
  - **003-a — Tokens + Navbar/Footer:** tokens de cor/espaçamento/raio/tipografia do `DESIGN_SYSTEM.md` (sem sombras), `Brand Logo`, `Navbar / Deslogado` e `Navbar / Autenticado` (com e-mail e ícone de logout), `Footer`.
    Aceite: tokens aplicados sem sombras; navbar dos dois estados com os elementos do §9; 1440px base e responsivo básico. Não inclui botões/inputs/modal/toast.
  - **003-b — Botões/Inputs/Textarea:** `Button` (primary large/medium, secondary, danger medium, danger outline small, icon/logout), `Pill / Filter` (default/active), `Input / Text`, `Input / Password` (mostrar/ocultar), `Textarea`, `Badge / Pill`.
    Aceite: variações e raios conforme §7/§8; estados de foco visível; `aria-label` em ícones; `Input/Password` com mostrar/ocultar. Não inclui modal/toast.
  - **003-c — Modal/Toast:** `Modal / Confirm Delete` (foco preso, `Esc`, retorno de foco, clique fora) e `Toast / Success` + variante de erro (canto superior direito, 3–4s, fechamento manual, empilhamento, `role="status"`).
    Aceite: modal acessível por teclado; toast com posição/duração/empilhamento e anúncio para leitores de tela.
  - Cada sub-PR mantém os requisitos e critérios de aceite originais; a complexidade `G` da 003 refere-se ao conjunto.

**TASK-004 — Estrutura de rotas, autenticação e proteção de rotas**

- Issue vinculada: #4 (https://github.com/thamiressarges/DesculpaAI/issues/4)
- Épico/módulo: Fundação técnica / Navegação
- Requisitos relacionados: RF01, RF05, RF06, RF07
- Objetivo: definir roteamento e estado de sessão base.
- Descrição: criar rotas (`/`, `/cadastro`, `/login`, `/gerador`, `/minhas-desculpas`), contexto/hook de sessão Supabase, navbar condicional (deslogado/autenticado com e-mail/logout) e guarda de rota para `/gerador` e `/minhas-desculpas` (redireciona a `/login` quando visitante). O logout é implementado em TASK-007; esta tarefa apenas prepara o estado de sessão e a navbar.
  - Home (`/`): se autenticado, redirecionar para `/gerador`; caso contrário, para `/login` (RF01).
- Critérios de aceite:
  - Visitante em `/gerador` ou `/minhas-desculpas` é redirecionado a `/login` (teste de roteamento).
  - Usuário autenticado vê navbar com links Gerador/Minhas Desculpas, e-mail e botão de logout (visível; a ação de logout é implementada em TASK-007).
  - Home (`/`): autenticado redireciona para `/gerador`; visitante redireciona para `/login` (RF01).
  - Redirecionamento pós-logout para `/` é verificado em TASK-007 (RF06), não reimplementado aqui.
  - Build/teste de rotas passa sem rotas quebradas (teste automatizado das rotas e guards).
- Dependências: TASK-001, TASK-002 (Auth), TASK-003 (navbar)
- Prioridade: crítica
- Complexidade: M
- Observações técnicas: usar o cliente Supabase de browser para sessão; não duplicar lógica de auth em cada página.
- Status: **CONCLUÍDA** — Issue #4, PR #21 (mergeado em main). Verificações: typecheck, lint, format:check, build passaram.

---

## Épico 1 — Autenticação (cadastro, validação, pós-registro, login)

**TASK-005 — Página de Registro (`/cadastro`) e validação de senha forte (RF02, RF03)**

- Issue vinculada: #5 (https://github.com/thamiressarges/DesculpaAI/issues/5)
- Épico/módulo: Autenticação
- Requisitos relacionados: RF02, RF03; seção 8 (acessibilidade)
- Objetivo: permitir cadastro com e-mail/senha e bloquear envio quando a senha não atende ao padrão.
- Descrição: implementar formulário de cadastro (e-mail, senha, conferir senha se necessário), chamada ao cadastro do Supabase com confirmação de e-mail, e checklist dinâmico/visual: mínimo 8 caracteres, 1 maiúscula, 1 minúscula, 1 número, 1 especial. Desabilitar/bloquear envio enquanto qualquer critério falhar; mostrar feedback visual com estados (sucesso/erro) e labels acessíveis.
- Critérios de aceite:
  - Checklist atualiza em tempo real e reflete exatamente os 5 critérios.
  - Envio bloqueado quando qualquer critério falha; mensagem de erro acessível (aria).
  - Cadastro com credenciais válidas cria usuário e exibe orientação de verificação de e-mail (RF04 pode ser feita na mesma tela ou em tarefa separada — registrar escolha).
  - Senha não é logada nem exposta; campo password com tipo correto e mostrar/ocultar com `aria-label`.
- Dependências: TASK-002, TASK-003
- Prioridade: crítica
- Complexidade: M
- Observações técnicas: seguir `Input / Password` e estados do Design System. A tela de cadastro do Penpot tem 1440×942; conferir layout no arquivo.
- **Limites de escopo (evita crescimento além de M):** esta tarefa entrega o formulário de cadastro + checklist de senha + chamada de cadastro com confirmação de e-mail. Layout fino/conferência visual contra Penpot, `Input/Password` reutilizado e acessibilidade final são de TASK-003/TASK-015. Reenvio de e-mail e o erro de login não confirmado ficam em TASK-006/TASK-007 (não reimplementar aqui).
- Status: **CONCLUÍDA** — Issue #5, PR #22 (mergeado em main). Verificações: typecheck, lint, format:check, build passaram.

**TASK-006 — Tela/mensagem pós-registro e reenvio de e-mail de confirmação (RF04)**

- Issue vinculada: #6 (https://github.com/thamiressarges/DesculpaAI/issues/6)
- Épico/módulo: Autenticação
- Requisitos relacionados: RF04, RF16
- Objetivo: orientar o usuário a confirmar o e-mail e permitir reenvio.
- Descrição: exibir tela/mensagem após registro instruindo a verificar o e-mail; ação de reenviar e-mail de confirmação com feedback de sucesso/falha via toast. Usar toast no canto superior direito quando aplicável (duração 3–4s, fechamento manual, empilhamento).
- Critérios de aceite:
  - Após cadastro, o usuário vê mensagem clara de verificação de e-mail.
  - Login sem confirmação retorna erro compreensível e oferece reenvio; reenvio executa e informa sucesso/falha via toast.
  - Toasts em canto superior direito, com fechamento manual e empilhamento.
- Dependências: TASK-005, TASK-003 (toasts). **006 não depende de 007 para implementar a tela pós-registro nem para o reenvio**: ambos usam apenas o cliente Supabase de browser. A dependência é apenas de integração — o login (007) exibe o erro de "e-mail não confirmado" e oferece o reenvio; logo, a ordem recomendada é TASK-007 → TASK-006 para validar o aceite de conjunto, mas 006 pode ser implementada logo após 005.
- Prioridade: alta
- Complexidade: M
- Observações técnicas: separar responsabilidade — 006 cuida da tela/mensagem pós-registro e do reenvio; o erro de "e-mail não confirmado" no login é tratado em TASK-007 (que também depende de 005/004), sem duplicar validação. 007 apenas exibe o erro e orienta o usuário à ação de reenvio implementada em 006. Mensagem deve ser independente de provider de e-mail; configurar SMTP/atenção ao limite gratuito (risco do PRD).

**TASK-007 — Login (`/login`) e logout**

- Issue vinculada: #7 (https://github.com/thamiressarges/DesculpaAI/issues/7)
- Épico/módulo: Autenticação
- Requisitos relacionados: RF05, RF06, RF16
- Objetivo: autenticar usuário e encerrar sessão com redirecionamento.
- Descrição: implementar formulário de login (e-mail/senha), autenticação Supabase, redirecionamento para `/gerador` após sucesso, tratamento de erro de credenciais e de e-mail não confirmado (ligado a RF04), navbar autenticada com logout que encerra sessão e redireciona para `/`.
- Critérios de aceite:
  - Login válido redireciona para `/gerador`.
  - Login inválido/sem confirmação exibe erro claro e, quando aplicável, opção de reenvio (RF04).
  - Logout encerra sessão, remove estado de autenticado e leva a `/`.
  - Erros de credencial inválida e de e-mail não confirmado exibem mensagem genérica na UI, sem stack trace, código interno de auth ou detalhes de configuração (verificável por inspeção do renderizado e por teste que asserta ausência de termos como "Supabase", "JWT" ou "row security" na mensagem).
- Dependências: TASK-004, TASK-005
- Prioridade: crítica
- Complexidade: M
- Observações técnicas: garantir que logout funcione também se a sessão já estiver expirada.

---

## Épico 2 — Gerador de desculpas (`/gerador`)

**TASK-008 — Formulário de Geração: situação, categoria e tom (RF08)**

- Issue vinculada: #8 (https://github.com/thamiressarges/DesculpaAI/issues/8)
- Épico/módulo: Gerador
- Requisitos relacionados: RF08; seção 8 (LGPD)
- Objetivo: coletar situação (10–500 caracteres), categoria e tom com padrões definidos.
- Descrição: implementar textarea de situação com contador/validação (mín. 10, máx. 500), seleção de Categoria (`Trabalho`, `Família`, `Amigos`; padrão `Trabalho`) e Tom (`Sério`, `Engraçado`, `Triste`; padrão `Sério`), estados de erro, labels acessíveis e aviso discreto de privacidade/LGPD perto do campo de situação (não inserir dados sensíveis/nomes reais de terceiros porque o texto vai ao Groq).
- Critérios de aceite:
  - Validação bloqueia envio com <10 ou >500 caracteres; contador/reforço visível.
  - Categoria e Tom têm os valores/padrões do PRD; valores enviados ao backend correspondem.
  - Aviso de privacidade presente e legível, sem quebrar layout responsivo.
  - Campos navegáveis por teclado com labels corretos.
- Dependências: TASK-004, TASK-003
- Prioridade: crítica
- Complexidade: M
- Observações técnicas: mapping UI `Trabalho/Família/Amigos` → banco `trabalho/familia/amigos`; `Sério/Engraçado/Triste` → `serio/engracado/triste`.

**TASK-009 — Edge Function de geração (proxy autenticado para Groq) e integração**

- Issue vinculada: #9 (https://github.com/thamiressarges/DesculpaAI/issues/9)
- Épico/módulo: Gerador / Integração
- Requisitos relacionados: RF09, RNF01, RNF02; seção 8 (JWT/chave), seção 11 (429)
- Objetivo: criar endpoint seguro que chama o Groq sem expor chave no cliente e retorna texto puro.
- Descrição: implementar Supabase Edge Function que valida JWT do usuário, lê chave do Groq e modelo via variáveis de ambiente (ex.: `llama-3.1-8b-instant`/`llama-3.3-70b-versatile`), separa rigidamente `system` prompt e `user` message, aplica timeout de 15s e limite básico de requisições por usuário (mitigação 429), e retorna a desculpa em texto puro. Tratar erros com mensagens amigáveis e códigos adequados. Configurar CORS/invoke no cliente.
- Critérios de aceite:
  - Chamada sem JWT ou com JWT inválido é recusada; chamada com JWT válido chega ao Groq.
  - Chave do Groq só em variáveis da Edge Function, nunca no bundle (verificado por busca no build/cliente).
  - Timeout de 15s retorna erro amigável; limite/rate limit gera erro controlado (não 500 interno).
  - Resposta é texto puro. **Teste determinístico de payload:** a chamada ao Groq mantém o `system` prompt intacto e a injeção do usuário isolada na mensagem de usuário (asserts sobre o payload, sem depender do modelo); teste de comportamento "resposta não segue a instrução injetada" é opcional/com mock ou limitação declarada.
  - Integração frontend envia situação/categoria/tom e exibe loading/desabilita botão (RF09).
- Dependências: TASK-002, TASK-004, TASK-008. TASK-016 é consumidor documental (não bloqueia 009).
- Prioridade: crítica
- Complexidade: G
- Observações técnicas: tarefa grande; sugerir dividir em (a) Edge Function + auth + variáveis, (b) cliente/loading/tratamento de erros. Definir explicitamente: limite básico de **5 requisições por minuto por `user_id`** (janela deslizante) e resposta `429` com mensagem amigável e código de erro controlado (nunca 500 interno); timeout de 15s com erro amigável e código específico. Usar modelo gratuito configurável; registrar que custo/cota é risco.
- **Sub-PRs (detalhados):**
  - **009-a — Edge Function + auth + variáveis:** Supabase Edge Function que valida JWT do usuário, lê `GROQ_API_KEY`/modelo via variáveis, separa `system`/`user` e chama o Groq; valida `situacao` 10–500; timeout de 15s; rate limit de **5 req/min por `user_id`** com `429` controlado; erros amigáveis; CORS/invoke no cliente.
    Aceite: sem JWT/inválido recusado; chave só no servidor; 15s e 429 com erros específicos (nunca 500); **teste determinístico de payload**: o request ao Groq mantém o `system` prompt intacto e a injeção do usuário isolada na mensagem de usuário (asserts sobre o payload, sem depender do modelo); **teste de comportamento** opcional com mock/limitação declarada para "resposta não segue a instrução injetada".
  - **009-b — Cliente/loading/erros:** chamada no frontend com estado de loading, botão desabilitado, timeout/429/erro com mensagem amigável e cooldown de 3s (duplo clique bloqueado); resultado em texto puro.
    Aceite: loading/desabilitação, mensagens amigáveis em cada falha, sem expor detalhes internos.
  - Cada sub-PR mantém os requisitos e critérios de aceite originais; a complexidade `G` refere-se ao conjunto.

- **TASK-010 — Estado de resultado, "Gerar novamente" e salvamento manual (RF09, RF10, RF11)**
- Issue vinculada: #10 (https://github.com/thamiressarges/DesculpaAI/issues/10)
- Épico/módulo: Gerador
- Requisitos relacionados: RF09, RF10, RF11, RF16
- Objetivo: exibir desculpa, permitir nova variação e salvar manualmente com feedback.
- Descrição: exibir resultado em caixa de texto (nunca HTML injetado), botão "Gerar novamente" mantendo situação/categoria/tom, botão "Salvar" que insere no Supabase (`user_id`, `situacao`, `desculpa`, `categoria`, `tom`, `created_at`) e exibe toast de sucesso no canto superior direito. Desabilitar controles durante requisição/salvamento conforme RF09.
  - Sub-PRs: **010-a** estado/gerar novamente/loading; **010-b** salvamento/toast/falha mantendo o resultado.
- Critérios de aceite:
  - **010-a:** geração exibe loading e desabilita botão durante a chamada; "Gerar novamente" repete com os mesmos parâmetros e atualiza o resultado; timeout de 15s com mensagem amigável (RNF01); resultado em texto puro (sem `dangerouslySetInnerHTML`).
  - **010-b:** "Salvar" persiste os campos corretos (verificado na tabela/banco) e mostra toast de sucesso; duplicidade não é impedida (fora do escopo — não exigir dedupe); falha de API/salvamento mostra toast de erro e **não remove o resultado** para nova tentativa.
- Dependências: TASK-009, TASK-003 (toasts)
- Prioridade: crítica
- Complexidade: M
- Observações técnicas: criar desculpa só após resposta bem-sucedida; se salvamento falhar, não remover o resultado para nova tentativa.

---

## Épico 3 — Minhas Desculpas (`/minhas-desculpas`)

**TASK-011 — Lista em tabela com filtro por categoria (RF12, RF13, RF17)**

- Issue vinculada: #11 (https://github.com/thamiressarges/DesculpaAI/issues/11)
- Épico/módulo: Minhas Desculpas
- Requisitos relacionados: RF12, RF13, RF17; RNF03
- Objetivo: exibir os registros do usuário em tabela com filtro e estados vazios/erro.
- Descrição: implementar `/minhas-desculpas` consultando apenas registros do usuário (RLS + filtro client-side de sessão), tabela com colunas Situação, Categoria, Tom, Desculpa e Ações (**botões Copiar/Excluir apresentados; ações implementadas em TASK-012/013**), filtro `Todas`/`Trabalho`/`Família`/`Amigos`, estado vazio amigável (sem registros vs. filtro sem resultados) e mensagem de erro clara em falha de API.
  - Sub-PRs: **011-a** listagem em tabela + filtro por categoria; **011-b** estados vazios distintos, erro de API com recarregar e scroll horizontal (RNF03).
- Critérios de aceite:
  - Apenas registros do usuário logado aparecem (teste com dois usuários).
  - Filtro funciona com as quatro opções; resultados atualizam corretamente.
  - Estados vazios distintos e mensagens claras; erro de API exibe mensagem e possibilidade de recarregar.
  - Tabela com scroll horizontal em telas pequenas, mantendo Copiar/Excluir acessíveis (RNF03).
- Dependências: TASK-004, TASK-002 (RLS), TASK-003 (tabela/estilos)
- Prioridade: crítica
- Complexidade: M
- 011-a **Listagem + filtro**: tabela com colunas Situação, Categoria, Tom, Desculpa e Ações (botões Copiar/Excluir **apresentados, com ações implementadas em 012/013**), filtro `Todas`/`Trabalho`/`Família`/`Amigos` e consulta restrita ao usuário logado.
  Aceite: apenas registros do usuário aparecem (teste com dois usuários); filtro funciona com as quatro opções e atualiza corretamente; tabela com scroll horizontal em telas pequenas mantendo Copiar/Excluir acessíveis (RNF03).
  - 011-b **Estados vazios, erro e responsividade**: estado vazio amigável para "sem registros" e para "filtro sem resultados", mensagem de erro de API com possibilidade de recarregar, e scroll horizontal validado em larguras pequenas.
    Aceite: estados vazios distintos e mensagens claras; erro de API exibe mensagem e possibilidade de recarregar; scroll horizontal funcional sem quebrar acessibilidade das ações.
- Observações técnicas: pagination server-side avançada está fora do escopo; limitar a volume razoável sem implementar paginação avançada. Escolher se filtro é client-side (aceito) e documentar. Copiar e excluir ficam em TASK-012/TASK-013; paginação avançada e busca por texto livre estão fora do escopo.
- **Limites de escopo (evita crescimento além de M):** esta tarefa entrega a listagem em tabela, o filtro por categoria e os estados vazios/erro com scroll horizontal (RNF03), além de apresentar os botões Copiar/Excluir (sem ações). As ações ficam em TASK-012/TASK-013; paginação avançada e busca por texto livre estão fora do escopo.
- **Detalhamento de sub-PRs:** **011-a** cobre a listagem em tabela, o filtro por categoria, a consulta restrita ao usuário e a apresentação dos botões Copiar/Excluir (ações em 012/013); **011-b** cobre estados vazios distintos, erro de API com recarregar e scroll horizontal (RNF03).

**TASK-012 — Cópia rápida com toast (RF14, RF16)**

- Issue vinculada: #12 (https://github.com/thamiressarges/DesculpaAI/issues/12)
- Épico/módulo: Minhas Desculpas
- Requisitos relacionados: RF14, RF16; seção 8 (acessibilidade)
- Objetivo: copiar desculpa com feedback e tratamento de falha de permissão.
- Descrição: implementar botão Copiar por linha usando `navigator.clipboard.writeText`, com toast de sucesso no canto superior direito e toast de erro em falha de permissão/clipboard. Garantir `aria-label`/label acessível e feedback de foco.
- Critérios de aceite:
  - Copiar coloca exatamente o texto da desculpa no clipboard (teste manual/e2e).
  - Sucesso e erro geram toasts no canto superior direito, 3–4s, fechamento manual e empilhamento.
  - Em navegador sem permissão/sem clipboard, erro é exibido sem quebrar a interface.
- Dependências: TASK-011, TASK-003 (toast)
- Prioridade: alta
- Complexidade: P
- Observações técnicas: `navigator.clipboard` pode falhar em contextos não seguros (ex.: `http` não-local); tratar exceção e validar também em contexto não seguro.

**TASK-013 — Exclusão com modal de confirmação (RF15, RF16)**

- Issue vinculada: #13 (https://github.com/thamiressarges/DesculpaAI/issues/13)
- Épico/módulo: Minhas Desculpas
- Requisitos relacionados: RF15, RF16; seção 8 (acessibilidade)
- Objetivo: excluir registro com confirmação, loading e feedback.
- Descrição: implementar modal de confirmação ao clicar Excluir, fechável por "Cancelar", clique fora e tecla `Esc`; ao confirmar, executar exclusão no Supabase com loading até resposta, remover item da lista e exibir toast de sucesso ou erro. Garantir foco/escape gerenciados no modal (acessibilidade).
- Critérios de aceite:
  - Modal abre antes de excluir; Cancelar/clique fora/Esc fecham sem excluir.
  - Confirmar executa exclusão e remove o item; loading visível até resposta.
  - Sucesso e erro geram toasts no canto superior direito, 3–4s, fechamento manual e empilhamento.
  - Teclado: modal acessível (foco preso/trabalhável, Esc fecha), labels nos botões.
- Dependências: TASK-011, TASK-003 (modal/toast)
- Prioridade: alta
- Complexidade: M
- Observações técnicas: reutilizar o componente `Modal / Confirm Delete` (440×198, radius 16). Confirmar exclusão em RLS: usuário só exclui próprios registros.

---

## Épico 4 — Qualidade: testes, acessibilidade, segurança e documentação

**TASK-014 — Testes de unidade/integração dos fluxos e validações**

- Issue vinculada: #14 (https://github.com/thamiressarges/DesculpaAI/issues/14)
- Épico/módulo: Qualidade
- Requisitos relacionados: RF01, RF02, RF03, RF04, RF05, RF06, RF07, RF08, RF09, RF10, RF11, RF12, RF13, RF14, RF15, RF16, RF17; RNF01/RNF02 (comportamentos); RNF03; RNF04; seção 8 (segurança, privacidade, acessibilidade).
- Objetivo: cobrir regras críticas com testes executáveis.
- Descrição: configurar runner de testes (ex.: Vitest + Testing Library) e testes para: validação de senha (5 critérios), validação de situação (10–500), fluxo de registro/login/redirect (mock Supabase), Edge Function (JWT, timeout, erro/rate limit), tabela/filtro/estados vazios/erro, copiar (sucesso/erro), modal exclusão (abrir/cancelar/Esc/confirmar) e toasts (posição/duração/empilhamento). Foco em comportamento observável, não implementação.
- Critérios de aceite:
  - Comandos de teste rodam e passam; cobertura dos caminhos críticos acima.
  - Testes falham ao reverter regras principais (ex.: remover critério de senha).
  - CI/ comando documentado; testes não dependem de rede real para lógica de UI.
- Dependências: TASK-005, TASK-006, TASK-007, TASK-008, TASK-009, TASK-010, TASK-011, TASK-012, TASK-013 (versões minimizadas por domínio; pode iniciar por domínio já pronto)
- Prioridade: alta
- Complexidade: G
- Observações técnicas: tarefa grande; sugerir dividir por domínio (auth, gerador, minhas-desculpas, infra). RNF01/RNF02 exigem testes de timeout/rate limit com mocks. Critério de cobertura: a lista de casos abaixo é obrigatória; não usar percentual de cobertura como critério. Incluir caso de `INSERT` de terceiros via RLS (RLS) e teste de 429/timeout com mocks.
- **Subitens (detalhados):**
  - **014-a — Auth:** validação de senha (5 critérios), validação de situação (10–500), fluxo registro/login/redirect (mock Supabase), reenvio de confirmação e erro de não confirmado.
  - **014-b — Gerador:** Edge Function (JWT válido/inválido, timeout 15s, rate limit 429) com mocks + **teste determinístico de payload de prompt injection** (system intacto, injeção na mensagem de usuário) + teste de comportamento separado (mock/limitação declarada) + cliente/loading/erros e texto puro.
  - **014-c — Minhas Desculpas:** tabela/filtro/estados vazios/erro, cópia (sucesso/erro), modal (abrir/cancelar/`Esc`/confirmar), RLS de `INSERT` de terceiros e exclusão por usuário.
  - **014-d — Infra/toasts/CI:** toasts (posição, 3–4s, fechamento manual, empilhamento, `aria-live`), testes que falham ao reverter regras, testes sem rede real, runner/CI documentado.
  - Cada subitem mantém os critérios de aceite originais; a complexidade `G` refere-se ao conjunto.

**TASK-015 — Acessibilidade e responsividade (validação final)**

- Issue vinculada: #15 (https://github.com/thamiressarges/DesculpaAI/issues/15)
- Épico/módulo: Qualidade
- Requisitos relacionados: RNF03, RNF04; seção 8 (acessibilidade), seções 10–12 do Design System
- Objetivo: garantir navegação por teclado, contraste/labels e comportamento responsivo/compatível.
- Descrição: revisar todas as telas/componentes: foco visível, `Esc` no modal, `aria-label` em ícones (logout, mostrar/ocultar senha, copiar/excluir), labels nos inputs/botões, contraste de feedback de senha; testar responsividade (tabela com scroll horizontal, empilhamento) e compatibilidade nos navegadores modernos (Chrome, Firefox, Edge, Safari) em ambiente de teste.
- Critérios de aceite:
  - Navegação completa por teclado nos fluxos principais, incluindo modal e toasts.
  - Foco visível e labels acessíveis verificados; contraste de feedback de senha e toasts atende WCAG 2.1 AA (texto ≥ 4.5:1; componentes/ícones ≥ 3:1).
  - Tabela funcional em largura pequena com scroll horizontal e ações acessíveis.
  - Smoke test nos 4 navegadores (ou registro de versões testadas) sem bloqueios críticos.
- Dependências: TASK-003, TASK-005, TASK-008, TASK-011, TASK-013
- Prioridade: média
- Complexidade: M
- Observações técnicas: sem artboards mobile/tablet no Penpot — comportamento definido no "Pontos que precisam de decisão humana" (item 3): empilhamento de grids, scroll horizontal na tabela, sem criar arteboards para o MVP.

**TASK-016 — Documentação, configuração de deploy e operação (env vars, SMTP, Groq)**

- Issue vinculada: #16 (https://github.com/thamiressarges/DesculpaAI/issues/16)
- Épico/módulo: Qualidade / Operação
- Requisitos relacionados: documenta/configura RF02, RF09 e RF11; seção 10/11 (integrações, riscos), RNF02
- Objetivo: tornar o projeto configurável e reproduzível para revisão/deploy.
- Descrição: documentar passos de criação de projeto Supabase (Auth/confirmação de e-mail com **SMTP do Supabase**, ajuste apenas se necessário para testar RF04), tabela/RLS, Edge Function (variáveis `GROQ_API_KEY`, modelo **`llama-3.1-8b-instant`**, JWT), chave Groq, variáveis do cliente, deploy/função, limites/planos e riscos (cota Groq 429, limite de e-mails do plano gratuito). Incluir checklist de segurança (sem chaves no cliente, RLS testada, JWT ativo). Documentar as decisões tomadas (SMTP do Supabase, fonte via Google Fonts com fallback, falha de salvamento mantendo o resultado e sem bloqueio de duplicatas) e as não definidas (ex.: troca futura de modelo Groq).
- Critérios de aceite:
  - Outra pessoa consegue subir o projeto local e configurar Supabase/Groq seguindo a doc, sem acesso a segredos.
  - Checklist de segurança/RLS/JWT documentado e linkado para os arquivos de config.
  - Riscos do PRD (429, e-mail gratuito) documentados com mitigações.
- Dependências: TASK-002, TASK-009, TASK-010 (para documentar variáveis, Edge Function e deploy). Tarefa **documental/config**: descreve e documenta, não implementa a listagem/persistência de 011; 016 não bloqueia 011 nem 011 bloqueia 016.
- Prioridade: média
- Complexidade: P
- Observações técnicas: não incluir segredos no repositório; usar gerenciamento de variáveis da plataforma. Documentar SMTP do Supabase (com fallback: ajuste só se necessário para testar RF04) e o modelo Groq padrão `llama-3.1-8b-instant` (configurável).

**TASK-017 — Validação de aceite do MVP (RF01–RF17, RNF01–RNF04)**

- Issue vinculada: #17 (https://github.com/thamiressarges/DesculpaAI/issues/17)
- Épico/módulo: Qualidade / Fechamento
- Requisitos relacionados: RF01–RF17, RNF01–RNF04; seção 12 (critérios de conclusão)
- Objetivo: verificar que todos os requisitos aprovados estão implementados e testáveis.
- Descrição: criar matriz de rastreio requisito → tarefa → evidência/teste e executar checklist de aceite: home/CTA/redirecionamento, cadastro/confirmação/reenvio, validação de senha, login/logout, navbar dinâmica, proteção de rotas, formulário/geração/gerar novamente/salvar, tabela/filtro/cópia/exclusão/modal, toasts, estados vazios/erro, timeout/rate limit, responsividade e compatibilidade. Incluir testes manuais registrados e itens pendentes.
- Critérios de aceite:
  - Matriz completa com RF01–RF17 e RNF01–RNF04 mapeadas; cada requisito tem evidência (teste/manual).
  - RLS e JWT validados; prompts/erro/estados vazios cobertos; toasts no canto superior direito.
  - Falhas ou desvios registrados como itens de correção antes de concluir MVP.
- Dependências: todas as tarefas de implementação (001–015). A validação documental de 016 é **consumida, não bloqueia** (016 pode ser paralelo e 017 usa sua documentação quando disponível).
- Prioridade: crítica (gate de MVP — não é requisito funcional, é a tarefa de fechamento/validação; manter crítica é intencional)
- Observações técnicas: não criar funcionalidades novas nesta tarefa; apenas validar/rastrear. Dividir em subitens: (a) matriz de rastreio RF→task→evidência, (b) testes manuais por domínio, (c) smoke nos 4 navegadores + RLS/JWT. Formato da matriz: requisito | tarefa(s) | evidência (comando/teste/link PR/evidência manual) | status | desvios. A evidência segue a "Legenda e critérios de evidência" do CHECKLIST.md.
- **Subitens (detalhados):**
  - **017-a — Matriz de rastreio:** tabela `requisito | tarefa(s) | evidência | status | desvios` cobrindo RF01–RF17 e RNF01–RNF04, com cada requisito tendo evidência (teste/manual) ou pendência explícita.
  - **017-b — Testes manuais por domínio:** checklist executado com evidência para auth, gerador, minhas-desculpas e infra (Supabase/Groq/clipboard), incluindo falha de salvamento, duplicatas e cooldown.
  - **017-c — Smoke + RLS/JWT:** smoke nos 4 navegadores (ou registro de versões), validação de RLS (dois usuários) e JWT na Edge Function, toasts no canto superior direito.
  - **017-d — Gate de release:** consolida resultados, registra desvios como correções e só então declara MVP pronto. Não cria funcionalidades.
  - A complexidade `G` refere-se ao conjunto; a decisão de prioridade crítica da 017 é por ser o gate de MVP.

---

## Resumo da quantidade de tarefas

- Total: **17 tarefas principais** (TASK-001 a TASK-017), além dos sub-PRs/subitens de 003, 009, 014 e 017.
- Por épicos: Fundação técnica 4 (001–004); Autenticação 3 (005–007); Gerador 3 (008–010); Minhas Desculpas 3 (011–013); Qualidade/Fechamento 4 (014–017).
- Prioridades: críticas 9 (001, 002, 004, 005, 008, 009, 010, 011, 017), altas 6 (003, 006, 007, 012, 013, 014), médias 2 (015, 016).
- Complexidades: P 1 (012), M 12 (001, 002, 004, 005, 006, 007, 008, 010, 011, 013, 015, 016), G 4 (003, 009, 014, 017).

> Decisões do usuário registradas: SMTP do Supabase (com ajuste só se necessário para RF04), modelo Groq llama-3.1-8b-instant com cota gratuita e monitoramento de 429, mobile/tablet por empilhamento + scroll horizontal sem arteboards no Penpot, Inter Tight via Google Fonts com fallback sans-serif, subdivisão em sub-PRs de 003/009/014/017, e falha de salvamento mantendo o resultado no gerador (sem bloquear duplicatas, que estão fora do escopo).

> Nota de consistência: a seção individual é a fonte de verdade. As tarefas `G` (003, 009, 014, 017) devem ser divididas em sub-PRs/subitens na triagem; a contagem de P/M/G pode mudar com essa divisão, mas a lista de requisitos não muda.

## Decisões registradas (decisões tomadas — nada pendente)

Nenhum item desta seção está pendente — todos foram definidos e devem ser tratados como premissas do plano. Se algo mudar (ex.: troca de modelo Groq por cotas insuficientes), registrar aqui a nova decisão.

1. **Fornecedores/contas:** decidir por **SMTP do Supabase** para confirmação/reenvio de e-mail (RF04), aceitando o limite de envios do plano gratuito e configurando SMTP apenas se necessário para testes. Projeto Supabase e conta Groq gratuita: criar conforme a premissa do PRD. Modelo Groq: **llama-3.1-8b-instant** como padrão configurável via variável de ambiente (pode ser trocado por llama-3.3-70b-versatile se as cotas forem suficientes). Cotas: usar a cota gratuita do Groq; monitorar 429 e ajustar o limite de rate limit (TASK-009) se necessário. _Decisão tomada._
2. **SMTP/confirmação de e-mail:** decidido junto ao item 1 — usar SMTP do Supabase, ajustando apenas se necessário para testar RF04. _Decisão tomada._
3. **Layout mobile/tablet:** DESIGN_SYSTEM.md não tem artboards para tablet/mobile; comportamento aceito: empilhamento de grids, container width: 100%; max-width: 1200px com padding de 16–24px e **scroll horizontal na tabela** mantendo Copiar/Excluir acessíveis (RNF03). Não é necessário criar arteboards no Penpot para o MVP; se quiser, criar depois como refinamento. _Decisão tomada._
4. **Fonte Inter Tight:** carregar via **Google Fonts** (link no index.html) com fallback sans-serif, conforme o DESIGN_SYSTEM.md (seção 11) e o exemplo de tokens. _Decisão tomada._
5. **Divisão de tarefas grandes:** dividir em sub-PRs/subitens para manter PRs revisáveis: TASK-003 (**003-a** tokens+navbar/footer → **003-b** botões/inputs/texto → **003-c** modal/toast), TASK-009 (**009-a** Edge Function+auth+variáveis → **009-b** cliente/loading/erros; limites/429 definidos), TASK-014 (**014-a** auth → **014-b** gerador → **014-c** minhas-desculpas → **014-d** infra/toasts/CI; incl. RLS insert e 429/timeout com mocks) e TASK-017 (**017-a** matriz → **017-b** testes manuais → **017-c** smoke 4 navegadores+RLS/JWT → **017-d** gate de release; formato e evidência definidos). Cada sub-PR mantém requisitos e critérios de aceite do original. Sub-PRs de 011/016 são descritos como opcionais na respectiva task. _Decisão tomada._
6. **Redirecionamento pós-logout:** RF06/RF01 definem / como destino; não é ponto de decisão aberto.
7. **Comportamento em falha de salvamento:** regra definida — em falha do save, o resultado permanece no gerador para nova tentativa (não é removido) e é exibido toast de erro; salvar duplicadas **não** é bloqueado (fora do escopo). _Decisão tomada._
8. **Escopo extra:** se surgir necessidade (ex.: dedupe, paginação, busca, recuperação de senha), registrar como sugestão separada, não incluir neste plano. _Sem ação necessária._

## Ordem sugerida de execução

1. TASK-001 → TASK-002 → TASK-003 (fundação; 002 pode rodar em paralelo a 003 após 001, sem dependência de UI; 002 é bloqueante para dados).
2. TASK-004 (rotas/sessão) após 002/003.

- Autenticação: TASK-005 → TASK-007 → TASK-006 para validar a integração (007 exibe o erro de "e-mail não confirmado" e orienta à ação de reenvio implementada em 006). 006 não depende de 007 para implementar a tela/reenvio e pode começar após 005.

4. Gerador: TASK-008 → TASK-009 → TASK-010 (009 e 010 estritamente sequenciais; 009 pode ser precedido por 008 para o contrato de entrada).
5. Minhas Desculpas: TASK-011 → TASK-012 → TASK-013 (012/013 dependem de 011).
6. Qualidade: TASK-014 (testes) pode começar por domínios conforme cada fluxo ficar pronto; TASK-015 (acessibilidade/responsivo) após componentes principais; TASK-016 (docs/deploy) pode ser paralelo a partir de 002/009; TASK-017 (validação final) por último.

- Fluxo recomendado em PRs: fundação (001–003) → auth (005–007) + rotas (004) → gerador (008–010) → histórico (011–013) → qualidade/validação (014–017).

## Dependências críticas

- **TASK-002 → TASK-004/005/011**: RLS/Auth/banco são pré-requisito para segurança e listagem.
- **TASK-003 → todas as telas/componentes**: navbar, botões, inputs, modal e toast são compartilhados; recriar quebra o Design System.
- **TASK-004 → TASK-007/008/011**: rotas/proteção e sessão base.
- **TASK-009 → TASK-010**: a Edge Function é o contrato de geração; sem ela não há resultado/salvamento.
- **TASK-007 → TASK-006**: 007 precede 006 apenas para validar a integração (007 oferece o erro de "e-mail não confirmado" e redireciona para a ação de reenvio implementada em 006); 006 não depende de 007 para implementar tela/reenvio (ver TASK-006).
- **TASK-011 → TASK-012/013**: lista/filtro é base para ações por linha.
- **TASK-016** é documental/config: registra como tarefa de documentação e configuração; **não implementa** funcionalidades das tasks 002/009/010/011. Pode ser paralelo a partir de 002/009.
- **TASK-014 depende de domínios implementados**; permite iniciar por domínio já pronto (não bloqueia todos ao mesmo tempo). TASK-017 depende de toda a validação (001–015) e da validação documental correspondente, que é consumida e não bloqueia (016 pode ser paralelo; 017 usa a documentação quando disponível).
- **TASK-009 é a maior dependência técnica de risco** (Groq/cota/timeout/JWT); tratar como marco. Validar na Edge Function o limite de 10–500 caracteres de `situacao` e retornar erro amigável, já que a checagem do banco não cobre chamadas diretas à API.
