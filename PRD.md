# PRD — DesculpaAI (v2.0)

**Status:** Revisado e Aprovado  
**Plataforma:** Web (SPA Responsiva)  
**Stack:** React + Vite + Tailwind CSS + Supabase + Groq (via Edge Function)

---

## 1. Visão Geral e Objetivo do Produto

O **DesculpaAI** é uma aplicação web que utiliza inteligência artificial para gerar desculpas contextualizadas a partir de uma situação descrita pelo usuário, permitindo escolher a **categoria** e o **tom** desejados, além de salvar, filtrar, copiar e gerenciar o histórico pessoal de desculpas.

## 2. Problema e Oportunidade

Pessoas frequentemente enfrentam dificuldade para formular respostas rápidas, criativas ou adequadas ao contexto em situações cotidianas (trabalho, família ou amigos). O DesculpaAI oferece uma experiência simples, direta e personalizada para resolver esse bloqueio.

## 3. Público-Alvo e Personas

- **Público-alvo:** Geral (qualquer usuário com acesso à internet que precise de respostas rápidas).
- **Personas (Hipótese):**
  - **Profissional ocupado:** precisa de desculpas formais/sérias para atrasos ou remarcações no trabalho.
  - **Jovem/estudante:** busca respostas criativas, engraçadas ou empáticas para interações com amigos e família.

## 4. Objetivos e Métricas de Sucesso (Sugestão)

- Taxa de cadastro concluído com confirmação de e-mail.
- Média de desculpas geradas por usuário ativo.
- Taxa de desculpas salvas e copiadas em relação às geradas.
- Taxa de erro nas chamadas à Edge Function/Groq inferior a 2%.

## 5. Escopo do MVP

### Dentro do Escopo (Confirmado)

- Página inicial (`/` — Home) explicando o projeto.
- Autenticação completa: registro com confirmação de e-mail, validação de senha forte com feedback visual, login e logout.
- Navbar dinâmica para usuários autenticados (exibindo e-mail, link para Gerador, link para Minhas Desculpas e botão de Logout).
- Área restrita de geração de desculpas (`/gerador`) integrada ao Groq via **Supabase Edge Function**.
- Seleção de **Categoria** (`Trabalho`, `Família`, `Amigos`) e **Tom** (`Sério`, `Engraçado`, `Triste`).
- Salvamento de desculpas no Supabase (`situacao`, `desculpa`, `categoria`, `tom`, `user_id`, `created_at`).
- Página **Minhas Desculpas** (`/minhas-desculpas`) exibindo registros em **tabela**, com **filtro por categoria**, **cópia rápida** e **exclusão** com modal de confirmação.
- Notificações em **toast no canto superior direito** para feedback de ações (cópia, exclusão, salvamento e erros).

### Fora do Escopo do MVP

- Recuperação de senha ("Esqueci minha senha"). _(Confirmado)_
- Edição de desculpas já salvas. _(Revisado)_
- Busca por texto livre na tabela além do filtro por categoria. _(Revisado)_
- Paginação server-side avançada. _(Revisado)_
- Compartilhamento direto (WhatsApp, redes sociais). _(Revisado)_
- Exclusão de conta do usuário. _(Revisado)_
- Aplicativo mobile nativo. _(Confirmado)_

---

## 6. Requisitos Funcionais (RF)

| ID       | Requisito                                                                                                                                                                                                                                                                                               | Origem                |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| **RF01** | **Home (`/`):** Apresentar o propósito do DesculpaAI com CTA **"Começar"**. Se o usuário estiver autenticado, redirecionar para `/gerador`; caso contrário, para `/login`.                                                                                                                              | Confirmado            |
| **RF02** | **Registro de Conta (`/cadastro`):** Permitir cadastro com e-mail e senha, exigindo **confirmação de e-mail** pelo Supabase antes do acesso.                                                                                                                                                            | Confirmado            |
| **RF03** | **Validação de Senha Forte em Tempo Real:** Exibir checklist visual dinâmico exigindo mínimo de **8 caracteres**, **1 letra maiúscula**, **1 letra minúscula**, **1 número** e **1 caractere especial**. Bloquear envio se algum critério falhar.                                                       | Confirmado / Revisado |
| **RF04** | **Fluxo Pós-Registro:** Exibir tela/mensagem orientando a verificar o e-mail; caso o usuário tente logar antes de confirmar, exibir erro claro com opção de **reenviar e-mail de confirmação**.                                                                                                         | Revisado              |
| **RF05** | **Login (`/login`):** Permitir autenticação com e-mail e senha. Ao autenticar, redirecionar para `/gerador`.                                                                                                                                                                                            | Confirmado            |
| **RF06** | **Navbar Dinâmica:** Quando autenticado, exibir links para **Gerador** e **Minhas Desculpas**, o **e-mail do usuário** e o botão **Logout** (que encerra a sessão e redireciona para `/`).                                                                                                              | Confirmado / Revisado |
| **RF07** | **Proteção de Rotas:** Apenas usuários autenticados podem acessar `/gerador` e `/minhas-desculpas`. Visitantes não autenticados são redirecionados para `/login`.                                                                                                                                       | Confirmado / Revisado |
| **RF08** | **Formulário de Geração (`/gerador`):** Campo de texto para **situação** (mín. **10** e máx. **500** caracteres), seleção de **Categoria** (`Trabalho`, `Família`, `Amigos` — padrão: `Trabalho`) e **Tom** (`Sério`, `Engraçado`, `Triste` — padrão: `Sério`).                                         | Confirmado / Revisado |
| **RF09** | **Geração via Groq + Edge Function:** Enviar situação, categoria e tom para a **Supabase Edge Function**, que consulta um modelo gratuito do Groq e retorna a desculpa gerada em texto puro. Exibir estado de _loading_ e desabilitar o botão durante a requisição.                                     | Confirmado            |
| **RF10** | **Gerar Novamente:** Permitir solicitar uma nova variação de desculpa mantendo a situação, categoria e tom preenchidos.                                                                                                                                                                                 | Revisado              |
| **RF11** | **Salvamento Manual no Supabase:** Após a geração, exibir botão **"Salvar"** que persiste `user_id`, `situacao`, `desculpa`, `categoria`, `tom` e `created_at` no banco, com toast de sucesso no canto superior direito.                                                                                | Confirmado / Revisado |
| **RF12** | **Tabela "Minhas Desculpas" (`/minhas-desculpas`):** Exibir os registros do usuário em formato de tabela com as colunas **Situação**, **Categoria**, **Tom**, **Desculpa** e **Ações** (Copiar / Excluir).                                                                                              | Confirmado            |
| **RF13** | **Filtro por Categoria:** Permitir filtrar a tabela por `Todas`, `Trabalho`, `Família` ou `Amigos`.                                                                                                                                                                                                     | Confirmado            |
| **RF14** | **Cópia Rápida:** Botão para copiar a desculpa via `navigator.clipboard.writeText`, exibindo **toast de sucesso** no canto superior direito (ou **toast de erro** em caso de falha de permissão do navegador).                                                                                          | Confirmado / Revisado |
| **RF15** | **Exclusão com Modal de Confirmação:** Ao clicar em Excluir, abrir modal exigindo confirmação. Permitir fechar via **"Cancelar"**, clique fora do modal ou tecla **`Esc`**. Ao confirmar, exibir _loading_ até a resposta do Supabase, remover o item da lista e exibir **toast de sucesso** (ou erro). | Confirmado / Revisado |
| **RF16** | **Toasts de Feedback:** Todos os toasts devem aparecer no **canto superior direito**, com duração padrão de **3 a 4 segundos**, fechamento manual e suporte a empilhamento.                                                                                                                             | Confirmado / Revisado |
| **RF17** | **Estados Vazios e de Erro:** Em `/minhas-desculpas`, exibir estado vazio amigável quando não houver registros ou quando o filtro não retornar resultados, e mensagem de erro clara em caso de falha na API.                                                                                            | Revisado              |

---

## 7. Requisitos Não Funcionais (RNF)

- **RNF01 — Performance / Timeout:** A chamada à Supabase Edge Function deve possuir **timeout de 15 segundos**, retornando mensagem amigável em caso de expiração.
- **RNF02 — Rate Limiting:** Aplicar _cooldown_ curto no botão de geração (ex.: 3s) e limite básico de requisições por usuário na Edge Function para evitar erro `429` no plano gratuito do Groq.
- **RNF03 — Responsividade:** A tabela em **Minhas Desculpas** deve suportar scroll horizontal em telas menores (mobile) mantendo os botões de **Copiar** e **Excluir** acessíveis.
- **RNF04 — Compatibilidade:** Funcionar nos principais navegadores modernos (Chrome, Firefox, Edge, Safari).

## 8. Segurança, Privacidade e Acessibilidade

- **Autenticação na Edge Function (JWT):** A Supabase Edge Function deve validar obrigatoriamente o token JWT do usuário autenticado antes de invocar o Groq.
- **Chave da API protegida:** A chave do Groq deve residir exclusivamente nas variáveis de ambiente da Edge Function, nunca no bundle React/Vite.
- **RLS (Row Level Security):** A tabela `desculpas` no Supabase deve ter RLS habilitado com políticas de `SELECT`, `INSERT` e `DELETE` restritas a `auth.uid() = user_id`.
- **Prompt Injection e XSS:** Separar rigidamente `system` prompt e `user` message na chamada ao Groq e renderizar a resposta sempre como texto puro (nunca `dangerouslySetInnerHTML`).
- **Privacidade (LGPD):** Exibir aviso discreto próximo ao campo de situação recomendando não inserir dados pessoais sensíveis ou nomes reais de terceiros, pois o texto é enviado à API externa do Groq.
- **Acessibilidade:** Navegação por teclado no modal de exclusão (`Esc` para fechar), contraste adequado nos feedback visuais de senha e labels acessíveis nos botões de ação.

## 9. Modelo de Dados Sugerido (Supabase)

Tabela `desculpas`:

- `id` (`uuid`, PK, default `gen_random_uuid()`)
- `user_id` (`uuid`, FK -> `auth.users.id`, not null)
- `situacao` (`text`, not null, check: 10 a 500 caracteres)
- `desculpa` (`text`, not null)
- `categoria` (`text`, not null, check: `'trabalho'`, `'familia'`, `'amigos'`)
- `tom` (`text`, not null, check: `'serio'`, `'engracado'`, `'triste'`)
- `created_at` (`timestamptz`, default `now()`)

## 10. Integrações e Dependências

- **Supabase Auth:** Registro, confirmação de e-mail, login, sessão e logout.
- **Supabase Database (PostgreSQL):** Persistência e consulta com RLS.
- **Supabase Edge Functions:** Proxy seguro autenticado para a API do Groq.
- **Groq API:** Modelo gratuito configurável por variável de ambiente (ex.: `llama-3.1-8b-instant` ou `llama-3.3-70b-versatile`).

## 11. Riscos, Premissas e Restrições

- **Risco — Cota gratuita do Groq (erro 429):** Mitigado com timeout, cooldown e rate limiting básico na Edge Function.
- **Risco — Confirmação de e-mail em desenvolvimento:** O Supabase possui limite de envio de e-mails no plano gratuito, o que pode exigir configuração de SMTP ou atenção em testes.
- **Premissa:** O usuário já terá ou criará o projeto no Supabase e a conta gratuita no Groq antes do deploy.

## 12. Critérios de Conclusão do Produto (MVP)

O produto será considerado pronto quando todos os requisitos `RF01` a `RF17` e `RNF01` a `RNF04` estiverem implementados, com validação de JWT na Edge Function ativa, políticas de RLS testadas, fluxos de erro/estados vazios cobertos e todos os toasts funcionando no canto superior direito.
