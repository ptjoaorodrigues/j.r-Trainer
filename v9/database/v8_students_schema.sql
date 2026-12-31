-- J.R Trainer V8 — primeira estrutura de dados: ficha de aluno
-- Aplicar APENAS num projeto Supabase NOVO e exclusivo da V8.
-- Não executar no projeto jr-trainer-v7.
-- Antes de recolher dados reais: criar Auth, ligar RLS e rever RGPD/consentimentos.

create extension if not exists pgcrypto;

create table if not exists public.v8_students (
  id uuid primary key default gen_random_uuid(),
  trainer_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null,
  birth_date date,
  sex text check (sex is null or sex in ('Feminino','Masculino','Outro','Prefiro não indicar')),
  email text,
  phone text not null,
  nif text,
  address text,
  postal_code text,
  city text,
  emergency_contact text,
  emergency_phone text,
  goal text,
  height_cm numeric(5,2) check (height_cm is null or height_cm between 0 and 250),
  weight_kg numeric(6,2) check (weight_kg is null or weight_kg between 0 and 500),
  occupation text,
  experience_level text check (experience_level is null or experience_level in ('Iniciante','Intermédio','Avançado')),
  weekly_frequency smallint check (weekly_frequency is null or weekly_frequency between 0 and 7),
  training_history text,
  health_notes text,
  assessment_notes text,
  status text not null default 'Ativo' check (status in ('Ativo','Em pausa','Inativo','Potencial cliente')),
  service_type text not null default 'Personal Training individual',
  preferred_location text check (preferred_location is null or preferred_location in ('VivaGym Parque das Nações','VivaGym Marquês de Pombal','Outdoor','Privado')),
  session_duration_minutes smallint check (session_duration_minutes is null or session_duration_minutes in (30,45,60)),
  monthly_fee numeric(10,2) check (monthly_fee is null or monthly_fee >= 0),
  sessions_per_week smallint check (sessions_per_week is null or sessions_per_week between 0 and 14),
  start_date date,
  review_date date,
  lead_source text,
  availability_notes text,
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists v8_students_trainer_idx on public.v8_students(trainer_id);
create index if not exists v8_students_trainer_status_idx on public.v8_students(trainer_id,status);
create index if not exists v8_students_trainer_name_idx on public.v8_students(trainer_id,full_name);

alter table public.v8_students enable row level security;

create policy "V8 trainer reads own students" on public.v8_students
  for select to authenticated using ((select auth.uid()) = trainer_id);
create policy "V8 trainer creates own students" on public.v8_students
  for insert to authenticated with check ((select auth.uid()) = trainer_id);
create policy "V8 trainer updates own students" on public.v8_students
  for update to authenticated using ((select auth.uid()) = trainer_id) with check ((select auth.uid()) = trainer_id);
create policy "V8 trainer deletes own students" on public.v8_students
  for delete to authenticated using ((select auth.uid()) = trainer_id);

comment on table public.v8_students is 'V8 independent student profiles. Contains personal and potentially sensitive health data; access must be authenticated and trainer-scoped.';
