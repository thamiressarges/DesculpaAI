# Configuração do Supabase (TASK-002)

Este documento resume os passos para provisionar o ambiente Supabase do DesculpaAI.

## 1. Criar projeto no Supabase

- Acesse https://supabase.com e crie um novo projeto.
- Anote o **Project ID** e gere a URL: `https://<project-id>.supabase.co`.
- Em _Settings > API_, anote a **anon key** (chave pública do cliente).
- **Nunca** exponha a service role key no cliente nem a versionar.

## 2. Variáveis de ambiente

Copie `.env.example` para `.env` e preencha:

```
VITE_SUPABASE_URL=https://<project-id>.supabase.co
VITE_SUPABASE_ANON_KEY=<anon-key-public>
```

O arquivo `.env` está ignorado pelo Git (`.gitignore`).

## 3. Auth (e-mail + senha com confirmação de e-mail)

- Em _Authentication > Settings_, habilite "Email" como provedor.
- Ative "Enable email confirmations" para exigir confirmação de e-mail (RF02/RF04).
- Configure SMTP se necessário para testar reenvio de confirmação (plano gratuito tem limite de envios).

## 4. Tabela e RLS

Aplique a migration em _SQL Editor_:

```
supabase/migrations/0001_create_desculpas_table.sql
```

Isso cria a tabela `desculpas` com as colunas, constraints e políticas RLS (`SELECT`, `INSERT`, `DELETE` restritas a `auth.uid() = user_id`).

## 5. Teste de RLS (dois usuários)

Crie dois usuários A e B via Auth. Com sessão de A, verifique que:

- `SELECT` não retorna registros de B.
- `INSERT` com `user_id` de B é rejeitado.
- `DELETE` de registro de B é rejeitado.

## Referências

- `PRD.md` seção 9 (modelo de dados) e seção 8 (JWT/RLS).
- `TASKS.md` TASK-002.
