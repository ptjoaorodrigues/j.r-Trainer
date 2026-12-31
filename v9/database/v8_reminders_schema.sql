-- V8 reminders. Apply only to a dedicated V8 Supabase project.
create table if not exists public.v8_reminders (
 id uuid primary key default gen_random_uuid(),
 trainer_id uuid not null references auth.users(id) on delete cascade,
 student_id uuid references public.v8_students(id) on delete cascade,
 reminder_type text not null check(reminder_type in ('session','payment','contract','birthday','other')),
 title text not null,
 due_at timestamptz not null,
 lead_days integer not null default 0 check(lead_days between 0 and 365),
 notes text,
 completed_at timestamptz,
 created_at timestamptz not null default now()
);
create index if not exists idx_v8_reminders_trainer_due on public.v8_reminders(trainer_id,due_at);
create index if not exists idx_v8_reminders_student on public.v8_reminders(student_id,due_at);
alter table public.v8_reminders enable row level security;
create policy "V8 trainer reads own reminders" on public.v8_reminders for select to authenticated using ((select auth.uid())=trainer_id);
create policy "V8 trainer creates own reminders" on public.v8_reminders for insert to authenticated with check ((select auth.uid())=trainer_id);
create policy "V8 trainer updates own reminders" on public.v8_reminders for update to authenticated using ((select auth.uid())=trainer_id) with check ((select auth.uid())=trainer_id);
create policy "V8 trainer deletes own reminders" on public.v8_reminders for delete to authenticated using ((select auth.uid())=trainer_id);
