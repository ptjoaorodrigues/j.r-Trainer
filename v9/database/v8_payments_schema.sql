-- J.R Trainer V8 payments proposal. Apply ONLY to a dedicated V8 Supabase project.
create table if not exists public.v8_payments (
 id uuid primary key default gen_random_uuid(),
 trainer_id uuid not null references auth.users(id) on delete cascade,
 student_id uuid not null references public.v8_students(id) on delete cascade,
 amount numeric(10,2) not null check(amount > 0),
 due_month date not null,
 status text not null default 'owed' check(status in ('owed','received','cancelled')),
 paid_at timestamptz,
 payment_method text check(payment_method in ('Transferência','MB Way','Dinheiro','Outro')),
 description text,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 constraint v8_payment_received_requires_date check(status <> 'received' or paid_at is not null)
);
create index if not exists idx_v8_payments_trainer_month on public.v8_payments(trainer_id,due_month);
create index if not exists idx_v8_payments_student_month on public.v8_payments(student_id,due_month);
create index if not exists idx_v8_payments_trainer_status on public.v8_payments(trainer_id,status);
alter table public.v8_payments enable row level security;
create policy "V8 trainer reads own payments" on public.v8_payments for select to authenticated using ((select auth.uid())=trainer_id);
create policy "V8 trainer creates own payments" on public.v8_payments for insert to authenticated with check ((select auth.uid())=trainer_id);
create policy "V8 trainer updates own payments" on public.v8_payments for update to authenticated using ((select auth.uid())=trainer_id) with check ((select auth.uid())=trainer_id);
create policy "V8 trainer deletes own payments" on public.v8_payments for delete to authenticated using ((select auth.uid())=trainer_id);
