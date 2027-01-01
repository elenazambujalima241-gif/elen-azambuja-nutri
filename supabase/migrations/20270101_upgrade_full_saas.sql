-- =============================================================================
-- UPGRADE PARA SAAS COMPLETO — ELEN AZAMBUJA
-- Novas tabelas: clinical_notes, meal_plans, appointments, patient_invites
-- =============================================================================

alter table public.profiles
  add column if not exists status text not null default 'ativa' check (status in ('ativa', 'pausada', 'alta')),
  add column if not exists focus_tags text[] not null default array['Modulação Inflamatória', 'Ciclo Menstrual']::text[],
  add column if not exists birth_date text,
  add column if not exists cycle_day integer not null default 22 check (cycle_day between 1 and 45),
  add column if not exists cycle_length integer not null default 28 check (cycle_length between 20 and 45),
  add column if not exists last_period_date date,
  add column if not exists anamnesis jsonb not null default '{"main_complaint":"","conditions":[],"allergies":"","medications":"","sleep_hours":"","water_habit":"","bowel_frequency":"","routine_notes":""}'::jsonb;

create table if not exists public.clinical_notes (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.profiles(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  title text not null default 'Evolução de Consulta',
  content text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.meal_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null default 'Plano Alimentar Anti-inflamatório',
  phase_focus text not null default 'Todas as Fases do Ciclo',
  notes text not null default '',
  meals jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.profiles(id) on delete cascade,
  title text not null default 'Retorno Nutricional',
  scheduled_date date not null default (current_date + 30),
  scheduled_time text not null default '14:30',
  modality text not null default 'On-line' check (modality in ('On-line', 'Presencial')),
  status text not null default 'agendada' check (status in ('agendada', 'confirmada', 'realizada', 'remarcada', 'cancelada')),
  meeting_url text not null default '',
  summary_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.patient_invites (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text,
  phone text,
  plan_type text not null default 'Plano Trimestral Ativo',
  focus_tags text[] not null default array['Saúde da Mulher']::text[],
  cycle_objective text not null default 'Reduzir inflamação, regular o ciclo menstrual e recuperar energia com leveza.',
  status text not null default 'pendente' check (status in ('pendente', 'aceito')),
  created_at timestamptz not null default now()
);
