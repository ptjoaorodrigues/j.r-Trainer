-- V8 booking/message draft data. Apply only to dedicated V8 Supabase project.
create table if not exists public.v8_booking_messages (
 id uuid primary key default gen_random_uuid(),
 trainer_id uuid not null references auth.users(id) on delete cascade,
 student_id uuid not null references public.v8_students(id) on delete cascade,
 week_start date not null,
 message_text text not null,
 channel text not null default 'whatsapp' check(channel in ('whatsapp','email','other')),
 status text not null default 'draft' check(status in ('draft','prepared','sent_manually')),
 prepared_at timestamptz,
 created_at timestamptz not null default now()
);
create index if not exists idx_v8_booking_messages_trainer_week on public.v8_booking_messages(trainer_id,week_start);
alter table public.v8_booking_messages enable row level security;
create policy "V8 trainer reads own booking messages" on public.v8_booking_messages for select to authenticated using ((select auth.uid())=trainer_id);
create policy "V8 trainer creates own booking messages" on public.v8_booking_messages for insert to authenticated with check ((select auth.uid())=trainer_id);
create policy "V8 trainer updates own booking messages" on public.v8_booking_messages for update to authenticated using ((select auth.uid())=trainer_id) with check ((select auth.uid())=trainer_id);
create policy "V8 trainer deletes own booking messages" on public.v8_booking_messages for delete to authenticated using ((select auth.uid())=trainer_id);
