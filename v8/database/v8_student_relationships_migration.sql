-- Add UUID student relationships to existing V8 module tables.
-- Run only on a dedicated V8 Supabase project, after v8_students exists.
-- Review table names/constraints against the schemas installed in that project first.
alter table if exists public.v8_sessions add column if not exists student_id uuid references public.v8_students(id) on delete set null;
alter table if exists public.v8_payments add column if not exists student_id uuid references public.v8_students(id) on delete set null;
alter table if exists public.v8_student_contracts add column if not exists student_id uuid references public.v8_students(id) on delete set null;
alter table if exists public.v8_student_assessments add column if not exists student_id uuid references public.v8_students(id) on delete set null;
alter table if exists public.v8_session_tracking add column if not exists student_id uuid references public.v8_students(id) on delete set null;
alter table if exists public.v8_booking_messages add column if not exists student_id uuid references public.v8_students(id) on delete set null;
create index if not exists idx_v8_sessions_student_id on public.v8_sessions(student_id);
create index if not exists idx_v8_payments_student_id on public.v8_payments(student_id);
create index if not exists idx_v8_student_contracts_student_id on public.v8_student_contracts(student_id);
create index if not exists idx_v8_student_assessments_student_id on public.v8_student_assessments(student_id);
create index if not exists idx_v8_session_tracking_student_id on public.v8_session_tracking(student_id);
create index if not exists idx_v8_booking_messages_student_id on public.v8_booking_messages(student_id);
