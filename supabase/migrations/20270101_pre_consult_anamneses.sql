-- Anamneses Pré-Consulta (envio direto sem login + sincronização automática com o prontuário)
create table if not exists public.pre_consult_anamneses (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid references public.profiles(id) on delete set null,
  patient_name text not null,
  patient_email text,
  patient_phone text,
  consult_date text not null default '',
  anamnesis jsonb not null default '{}'::jsonb,
  completion_pct integer not null default 0 check (completion_pct between 0 and 100),
  status text not null default 'nova' check (status in ('nova', 'lida', 'revisada')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.pre_consult_anamneses enable row level security;
