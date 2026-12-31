-- J.R Trainer V8 exercise library and training plans. Apply ONLY to dedicated V8 Supabase project.
create table if not exists public.v8_exercises (
 id uuid primary key default gen_random_uuid(),
 trainer_id uuid not null references auth.users(id) on delete cascade,
 name text not null,
 muscle_group text not null,
 equipment text,
 instructions text,
 video_url text,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists idx_v8_exercises_trainer_name on public.v8_exercises(trainer_id,name);
alter table public.v8_exercises enable row level security;
create policy "V8 trainer reads own exercises" on public.v8_exercises for select to authenticated using ((select auth.uid())=trainer_id);
create policy "V8 trainer creates own exercises" on public.v8_exercises for insert to authenticated with check ((select auth.uid())=trainer_id);
create policy "V8 trainer updates own exercises" on public.v8_exercises for update to authenticated using ((select auth.uid())=trainer_id) with check ((select auth.uid())=trainer_id);
create policy "V8 trainer deletes own exercises" on public.v8_exercises for delete to authenticated using ((select auth.uid())=trainer_id);

create table if not exists public.v8_training_plans (
 id uuid primary key default gen_random_uuid(),
 trainer_id uuid not null references auth.users(id) on delete cascade,
 student_id uuid not null references public.v8_students(id) on delete cascade,
 name text not null,
 goal text not null,
 weekly_frequency smallint not null check(weekly_frequency between 1 and 7),
 status text not null default 'active' check(status in ('draft','active','archived')),
 notes text,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists idx_v8_plans_trainer_student on public.v8_training_plans(trainer_id,student_id);
alter table public.v8_training_plans enable row level security;
create policy "V8 trainer reads own plans" on public.v8_training_plans for select to authenticated using ((select auth.uid())=trainer_id);
create policy "V8 trainer creates own plans" on public.v8_training_plans for insert to authenticated with check ((select auth.uid())=trainer_id);
create policy "V8 trainer updates own plans" on public.v8_training_plans for update to authenticated using ((select auth.uid())=trainer_id) with check ((select auth.uid())=trainer_id);
create policy "V8 trainer deletes own plans" on public.v8_training_plans for delete to authenticated using ((select auth.uid())=trainer_id);

create table if not exists public.v8_training_plan_exercises (
 id uuid primary key default gen_random_uuid(),
 trainer_id uuid not null references auth.users(id) on delete cascade,
 plan_id uuid not null references public.v8_training_plans(id) on delete cascade,
 exercise_id uuid not null references public.v8_exercises(id) on delete restrict,
 sort_order integer not null default 0,
 sets smallint not null default 3 check(sets between 1 and 20),
 reps text not null default '10-12',
 load_description text,
 rest_seconds smallint not null default 60 check(rest_seconds between 0 and 900),
 notes text,
 created_at timestamptz not null default now()
);
create index if not exists idx_v8_plan_exercises_plan_order on public.v8_training_plan_exercises(plan_id,sort_order);
alter table public.v8_training_plan_exercises enable row level security;
create policy "V8 trainer reads own plan exercises" on public.v8_training_plan_exercises for select to authenticated using ((select auth.uid())=trainer_id);
create policy "V8 trainer creates own plan exercises" on public.v8_training_plan_exercises for insert to authenticated with check ((select auth.uid())=trainer_id);
create policy "V8 trainer updates own plan exercises" on public.v8_training_plan_exercises for update to authenticated using ((select auth.uid())=trainer_id) with check ((select auth.uid())=trainer_id);
create policy "V8 trainer deletes own plan exercises" on public.v8_training_plan_exercises for delete to authenticated using ((select auth.uid())=trainer_id);
