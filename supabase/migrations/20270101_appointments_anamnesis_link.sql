-- Permite agendar consultas tanto para pacientes já cadastradas quanto para novas clientes (pré-cadastro WhatsApp)
-- e gera automaticamente um token único de Anamnese Pré-Consulta para cada consulta agendada.

alter table public.appointments
  alter column patient_id drop not null;

alter table public.appointments
  add column if not exists guest_name text not null default '',
  add column if not exists guest_phone text not null default '',
  add column if not exists guest_email text not null default '',
  add column if not exists anamnesis_token text not null default encode(extensions.gen_random_bytes(10), 'hex'),
  add column if not exists anamnesis_submitted_at timestamptz null;

create unique index if not exists idx_appointments_anamnesis_token
  on public.appointments (anamnesis_token);

alter table public.pre_consult_anamneses
  add column if not exists appointment_id uuid references public.appointments(id) on delete set null,
  add column if not exists appointment_token text null;

create index if not exists idx_pre_consult_appointment_id
  on public.pre_consult_anamneses (appointment_id);

create or replace function private.link_pre_consult_appointment()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_appt record;
begin
  if new.appointment_token is not null and btrim(new.appointment_token) <> '' then
    select id, patient_id
      into v_appt
      from public.appointments
     where anamnesis_token = btrim(new.appointment_token)
     limit 1;

    if v_appt.id is not null then
      new.appointment_id := v_appt.id;
      if new.patient_id is null and v_appt.patient_id is not null then
        new.patient_id := v_appt.patient_id;
      end if;

      update public.appointments
         set anamnesis_submitted_at = now(),
             updated_at = now()
       where id = v_appt.id;
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists trg_pre_consult_link_appointment on public.pre_consult_anamneses;
create trigger trg_pre_consult_link_appointment
  before insert on public.pre_consult_anamneses
  for each row
  execute function private.link_pre_consult_appointment();
