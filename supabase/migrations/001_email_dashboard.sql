-- ============================================================================
-- AWS StudentClub GO — Dashboard de Disparo de E-mails em Massa
-- Migration 001: Allowlist de administradores + Histórico de campanhas + RLS
--
-- Como aplicar:
--   1. Abra o SQL Editor no painel do Supabase do projeto.
--   2. Execute este script inteiro.
--   3. Desabilite "Allow new users to sign up" em Authentication > Providers > Email.
--   4. Crie os usuários autorizados em Authentication > Users.
--   5. Insira os e-mails autorizados na tabela public.email_admins (exemplo no final).
-- ============================================================================

-- 1. Tabela de allowlist: apenas e-mails cadastrados aqui podem acessar o dashboard
create table if not exists public.email_admins (
  email text primary key,
  nome text,
  created_at timestamptz not null default now(),
  constraint email_admins_lowercase_check check (email = lower(trim(email)))
);

comment on table public.email_admins is
  'Lista de e-mails autorizados a operar o dashboard de disparo em massa (/admin/emails).';

alter table public.email_admins enable row level security;

-- Cada usuário autenticado só consegue ler a própria linha (não expõe a lista completa de admins)
drop policy if exists "email_admins_select_own" on public.email_admins;
create policy "email_admins_select_own"
  on public.email_admins
  for select
  to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- 2. Função auxiliar para verificar se o usuário autenticado está na allowlist
create or replace function public.is_email_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select
    auth.uid() is not null
    and exists (
      select 1
      from public.email_admins a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    );
$$;

revoke all on function public.is_email_admin() from public;
grant execute on function public.is_email_admin() to authenticated;

-- 3. Tabela de histórico de campanhas (a API Apps Script não lista campanhas)
create table if not exists public.email_campaigns (
  id uuid primary key default gen_random_uuid(),
  campaign_id text not null unique,
  tipo text not null check (tipo in ('informativo', 'aviso', 'promocional')),
  titulo text not null check (char_length(titulo) > 0 and char_length(titulo) <= 200),
  descricao text not null check (char_length(descricao) <= 20000),
  botao_texto text,
  botao_url text check (botao_url is null or botao_url ~ '^https://'),
  remetente text not null,
  total_destinatarios integer not null default 0 check (total_destinatarios >= 0 and total_destinatarios <= 5000),
  enfileirados integer not null default 0 check (enfileirados >= 0),
  invalidos jsonb not null default '[]'::jsonb,
  status_pendente integer not null default 0 check (status_pendente >= 0),
  status_enviando integer not null default 0 check (status_enviando >= 0),
  status_enviado integer not null default 0 check (status_enviado >= 0),
  status_erro integer not null default 0 check (status_erro >= 0),
  last_status_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_by_email text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.email_campaigns is
  'Histórico compartilhado de campanhas disparadas e último status sincronizado com o Apps Script.';

create index if not exists idx_email_campaigns_created_at
  on public.email_campaigns (created_at desc);

create index if not exists idx_email_campaigns_campaign_id
  on public.email_campaigns (campaign_id);

-- Trigger para manter updated_at atualizado automaticamente
create or replace function public.set_email_campaigns_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_email_campaigns_updated_at on public.email_campaigns;
create trigger trg_email_campaigns_updated_at
  before update on public.email_campaigns
  for each row
  execute function public.set_email_campaigns_updated_at();

-- 4. RLS para email_campaigns: somente admins da allowlist podem ler, inserir e atualizar
alter table public.email_campaigns enable row level security;

drop policy if exists "email_campaigns_admin_select" on public.email_campaigns;
create policy "email_campaigns_admin_select"
  on public.email_campaigns
  for select
  to authenticated
  using (public.is_email_admin());

drop policy if exists "email_campaigns_admin_insert" on public.email_campaigns;
create policy "email_campaigns_admin_insert"
  on public.email_campaigns
  for insert
  to authenticated
  with check (public.is_email_admin());

drop policy if exists "email_campaigns_admin_update" on public.email_campaigns;
create policy "email_campaigns_admin_update"
  on public.email_campaigns
  for update
  to authenticated
  using (public.is_email_admin())
  with check (public.is_email_admin());

-- ============================================================================
-- Exemplo para cadastrar admins autorizados (substitua pelos e-mails reais):
--
-- insert into public.email_admins (email, nome) values
--   ('organizador1@exemplo.com', 'Organizador 1'),
--   ('organizador2@exemplo.com', 'Organizador 2')
-- on conflict (email) do nothing;
-- ============================================================================
