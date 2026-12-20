-- Migration: 0001_create_desculpas_table.sql
-- Cria tabela desculpas com constraints da PRD seção 9 e RLS.

create table if not exists public.desculpas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  situacao text not null check (char_length(situacao) between 10 and 500),
  desculpa text not null,
  categoria text not null check (categoria in ('trabalho', 'familia', 'amigos')),
  tom text not null check (tom in ('serio', 'engracado', 'triste')),
  created_at timestamptz not null default now()
);

-- Habilitar RLS
alter table public.desculpas enable row level security;

-- Política SELECT: usuário só lê próprios registros
create policy "users can view own desculpas"
  on public.desculpas
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Política INSERT: usuário só insere próprios registros
create policy "users can insert own desculpas"
  on public.desculpas
  for insert
  to authenticated
  with check (auth.uid() = user_id);

-- Política DELETE: usuário só exclui próprios registros
create policy "users can delete own desculpas"
  on public.desculpas
  for delete
  to authenticated
  using (auth.uid() = user_id);
