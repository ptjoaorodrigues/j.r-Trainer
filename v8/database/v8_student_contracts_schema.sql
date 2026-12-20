-- V8 contracts/packages. Apply only to a dedicated V8 Supabase project.
create table if not exists public.v8_student_contracts (
 id uuid primary key default gen_random_uuid(),
 trainer_id uuid not null references auth.users(id) on delete cascade,
 student_id uuid not null references public.v8_students(id) on delete cascade,
 service_type text not null,
 starts_on date not null,
 ends_on date not null,
 price_eur numeric(10,2) not null check(price_eur >= 0),
 sessions_included integer not null check(sessions_included > 0),
 sessions_per_week integer check(sessions_per_week is null or sessions_per_week between 1 and 14),
 billing_period text not null default 'monthly',
 renewal text not null default 'manual' check(renewal in ('manual','agreed','no_renewal')),
 status text not null default 'pending' check(status in ('active','pending','paused','ended','cancelled')),
 notes text,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 check(ends_on >= starts_on)
);
create index if not exists idx_v8_contracts_trainer_status_end on public.v8_student_contracts(trainer_id,status,ends_on);
create index if not exists idx_v8_contracts_student on public.v8_student_contracts(student_id,starts_on);
alter table public.v8_student_contracts enable row level security;
create policy "V8 trainer reads own contracts" on public.v8_student_contracts for select to authenticated using ((select auth.uid())=trainer_id);
create policy "V8 trainer creates own contracts" on public.v8_student_contracts for insert to authenticated with check ((select auth.uid())=trainer_id);
create policy "V8 trainer updates own contracts" on public.v8_student_contracts for update to authenticated using ((select auth.uid())=trainer_id) with check ((select auth.uid())=trainer_id);
create policy "V8 trainer deletes own contracts" on public.v8_student_contracts for delete to authenticated using ((select auth.uid())=trainer_id);
