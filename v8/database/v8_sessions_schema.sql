-- J.R Trainer V8 agenda schema proposal.
-- Apply ONLY to a dedicated V8 Supabase project, never to V7.
create table if not exists public.v8_sessions (
  id uuid primary key default gen_random_uuid(),
  trainer_id uuid not null references auth.users(id) on delete cascade,
  student_id uuid not null references public.v8_students(id) on delete cascade,
  starts_at timestamptz not null,
  duration_minutes smallint not null check (duration_minutes in (30,45,60)),
  location text not null check (location in (
    'VivaGym Parque das Nações',
    'VivaGym Marquês de Pombal',
    'Outdoor',
    'Privado','On-line','Outro'
  )),
  objective text,
  status text not null default 'scheduled'
    check (status in ('scheduled','completed','cancelled','no_show')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint v8_sessions_end_future_not_required check (duration_minutes > 0)
);
create index if not exists idx_v8_sessions_trainer_starts
  on public.v8_sessions(trainer_id, starts_at);
create index if not exists idx_v8_sessions_student_starts
  on public.v8_sessions(student_id, starts_at);
alter table public.v8_sessions enable row level security;
create policy "V8 trainer reads own sessions" on public.v8_sessions
  for select to authenticated using ((select auth.uid()) = trainer_id);
create policy "V8 trainer creates own sessions" on public.v8_sessions
  for insert to authenticated with check ((select auth.uid()) = trainer_id);
create policy "V8 trainer updates own sessions" on public.v8_sessions
  for update to authenticated using ((select auth.uid()) = trainer_id)
  with check ((select auth.uid()) = trainer_id);
create policy "V8 trainer deletes own sessions" on public.v8_sessions
  for delete to authenticated using ((select auth.uid()) = trainer_id);
