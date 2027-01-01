-- =============================================================================
-- ELEN AZAMBUJA — NUTRIÇÃO & SAÚDE DA MULHER
-- Schema completo com RLS, Triggers de Seed Inicial e Ativação da Nutricionista
-- =============================================================================

create extension if not exists pgcrypto with schema extensions;

create schema if not exists private;
grant usage on schema private to authenticated;

create table if not exists private.app_config (
  key text primary key,
  value text not null,
  created_at timestamptz not null default now()
);

insert into private.app_config (key, value)
values ('nutri_code_sha256', encode(extensions.digest('ELEN-NUTRI-2027'::text, 'sha256'), 'hex'))
on conflict (key) do update set value = excluded.value;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'patient' check (role in ('patient', 'nutritionist')),
  full_name text not null default 'Paciente',
  email text,
  phone text,
  cycle_phase text not null default 'lutea' check (cycle_phase in ('menstrual', 'folicular', 'ovulatoria', 'lutea')),
  water_goal_ml integer not null default 2250 check (water_goal_ml between 500 and 5000),
  plan_type text not null default 'Plano Trimestral Ativo',
  cycle_objective text not null default 'Reduzir cólicas e inchaço pré-menstrual através de densidade nutricional e controle glicêmico.',
  bioactive_focus text not null default 'Ômega-3, magnésio, fibras prebióticas, cúrcuma e chás moduladores (camomila e erva-doce).',
  next_consult_title text not null default 'Retorno de 30 Dias',
  next_consult_date text not null default '18 de Maio',
  next_consult_time text not null default '14h30 (MS)',
  next_consult_mode text not null default 'On-line',
  pre_consult_checks jsonb not null default '{"exames": true, "duvidas": false, "diario": true}'::jsonb,
  selected_meal_options jsonb not null default '{"cafe-prot": "ovos-curcuma", "cafe-fruta": "frutas-vermelhas", "almoco-veg": "salada-brocolis", "almoco-prot": "salmao-ervas", "almoco-carbo": "arroz-feijao", "lanche-item": "iogurte-cacau", "jantar-item": "creme-abobora-frango"}'::jsonb,
  shopping_checked jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.daily_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  log_date date not null default current_date,
  cycle_phase text not null default 'lutea' check (cycle_phase in ('menstrual', 'folicular', 'ovulatoria', 'lutea')),
  water_ml integer not null default 0 check (water_ml between 0 and 6000),
  meals_done jsonb not null default '{"cafe": false, "almoco": false, "lanche": false, "jantar": false}'::jsonb,
  symptoms jsonb not null default '{"colica": 1, "inchaco": 1, "pernas": 0, "doce": 1, "energia": 2, "sono": 2, "intestino": 3}'::jsonb,
  symptom_note text not null default '',
  symptom_logged boolean not null default false,
  discomfort_score integer not null default 25 check (discomfort_score between 0 and 100),
  energy_score integer not null default 80 check (energy_score between 0 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, log_date)
);

create table if not exists public.routine_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  time_label text not null,
  title text not null,
  description text not null,
  is_done boolean not null default false,
  last_completed_date date,
  is_custom boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.lab_exams (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  code text,
  name text not null,
  category text not null default 'Marcador Clínico',
  value numeric not null,
  unit text not null,
  collected_date text not null,
  lab_range text not null default 'Avaliação em consulta',
  ideal_min numeric not null default 0,
  ideal_max numeric not null default 100,
  scale_max numeric not null default 120,
  ideal_label text not null default 'Em avaliação clínica',
  clinical_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.guides (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  category text not null check (category in ('Receitas', 'Rótulos', 'Restaurantes', 'Intestino')),
  read_time text not null default '3 min',
  tag text not null,
  title text not null,
  summary text not null,
  sections jsonb not null default '[]'::jsonb,
  elen_note text not null,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.nutritionist_activations (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  submitted_code text not null,
  activated_at timestamptz not null default now()
);

-- Indexes
create index if not exists profiles_role_idx on public.profiles (role);
create index if not exists daily_logs_user_date_idx on public.daily_logs (user_id, log_date desc);
create index if not exists routine_items_user_sort_idx on public.routine_items (user_id, sort_order, created_at);
create index if not exists lab_exams_user_created_idx on public.lab_exams (user_id, created_at desc);
create index if not exists guides_published_sort_idx on public.guides (published, sort_order);

-- RLS Policies & Private Functions
create or replace function private.is_nutritionist()
returns boolean
language sql
security definer
set search_path = ''
stable
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'nutritionist'
  );
$$;

revoke all on function private.is_nutritionist() from public, anon;
grant execute on function private.is_nutritionist() to authenticated;

alter table public.profiles enable row level security;
alter table public.daily_logs enable row level security;
alter table public.routine_items enable row level security;
alter table public.lab_exams enable row level security;
alter table public.guides enable row level security;
alter table public.nutritionist_activations enable row level security;
