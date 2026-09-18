-- Koda Site Builder: tabela de projetos.
-- Metadados em colunas (listagem, filtros, ordenação) e o site completo em jsonb.

create table if not exists public.projects (
  id           text primary key,
  slug         text not null unique,
  name         text not null,
  client       text not null default '',
  segment      text not null,
  template_id  text not null,
  status       text not null default 'demo'
               check (status in ('demo', 'negotiation', 'approved', 'development', 'finished')),
  favorite     boolean not null default false,
  revision     integer not null default 1,
  site         jsonb not null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists projects_updated_at_idx on public.projects (updated_at desc);
create index if not exists projects_segment_idx on public.projects (segment);

-- O painel acessa o banco somente pelo servidor, com a chave de serviço.
-- RLS ligado e nenhuma política criada = chaves públicas (anon) não leem nem gravam nada.
alter table public.projects enable row level security;
