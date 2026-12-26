-- J.R Trainer V8: metas mensais de treino por aluno
-- Revisar antes de aplicar. Não altera nem elimina dados existentes.
create table if not exists public.student_monthly_training_goals (
  id uuid primary key default gen_random_uuid(),
  trainer_id uuid not null references auth.users(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  goal_month date not null,
  target_workouts integer not null default 12 check (target_workouts between 1 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (student_id, goal_month)
);

create index if not exists student_monthly_training_goals_trainer_month_idx
  on public.student_monthly_training_goals (trainer_id, goal_month);

alter table public.student_monthly_training_goals enable row level security;

drop policy if exists "Trainer manages own student monthly goals"
  on public.student_monthly_training_goals;

create policy "Trainer manages own student monthly goals"
  on public.student_monthly_training_goals
  for all
  to authenticated
  using (
    trainer_id = auth.uid()
    and exists (
      select 1 from public.students s
      where s.id = student_id and s.trainer_id = auth.uid()
    )
  )
  with check (
    trainer_id = auth.uid()
    and exists (
      select 1 from public.students s
      where s.id = student_id and s.trainer_id = auth.uid()
    )
  );

drop policy if exists "Student reads own monthly training goal"
  on public.student_monthly_training_goals;

create policy "Student reads own monthly training goal"
  on public.student_monthly_training_goals
  for select
  to authenticated
  using (
    exists (
      select 1 from public.student_portal_accounts a
      where a.student_id = student_monthly_training_goals.student_id
        and a.auth_user_id = auth.uid()
    )
  );

comment on table public.student_monthly_training_goals is
  'J.R Trainer V8: monthly workout target per student, scoped to trainer RLS and student portal read access.';
