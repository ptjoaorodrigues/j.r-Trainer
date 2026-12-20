-- V8 session tracking. Apply only to a dedicated V8 Supabase project.
create table if not exists public.v8_session_tracking (
 id uuid primary key default gen_random_uuid(),
 trainer_id uuid not null references auth.users(id) on delete cascade,
 student_id uuid not null references public.v8_students(id) on delete cascade,
 session_date date not null,
 session_time time not null,
 duration_minutes integer not null check(duration_minutes in (30,45,60)),
 status text not null default 'planned' check(status in ('planned','completed','absent','cancelled')),
 package_total integer check(package_total is null or package_total > 0),
 notes text,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists idx_v8_session_tracking_trainer_date on public.v8_session_tracking(trainer_id,session_date);
create index if not exists idx_v8_session_tracking_student_date on public.v8_session_tracking(student_id,session_date);
alter table public.v8_session_tracking enable row level security;
create policy "V8 trainer reads own session tracking" on public.v8_session_tracking for select to authenticated using ((select auth.uid())=trainer_id);
create policy "V8 trainer creates own session tracking" on public.v8_session_tracking for insert to authenticated with check ((select auth.uid())=trainer_id);
create policy "V8 trainer updates own session tracking" on public.v8_session_tracking for update to authenticated using ((select auth.uid())=trainer_id) with check ((select auth.uid())=trainer_id);
create policy "V8 trainer deletes own session tracking" on public.v8_session_tracking for delete to authenticated using ((select auth.uid())=trainer_id);
