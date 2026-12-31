-- V8 physical assessment history. Apply only to a dedicated V8 Supabase project.
create table if not exists public.v8_student_assessments (
 id uuid primary key default gen_random_uuid(),
 trainer_id uuid not null references auth.users(id) on delete cascade,
 student_id uuid not null references public.v8_students(id) on delete cascade,
 assessed_on date not null default current_date,
 weight_kg numeric(5,2) check(weight_kg is null or weight_kg > 0),
 height_cm numeric(5,2) check(height_cm is null or height_cm > 0),
 waist_cm numeric(5,2) check(waist_cm is null or waist_cm > 0),
 hip_cm numeric(5,2) check(hip_cm is null or hip_cm > 0),
 chest_cm numeric(5,2) check(chest_cm is null or chest_cm > 0),
 arm_cm numeric(5,2) check(arm_cm is null or arm_cm > 0),
 thigh_cm numeric(5,2) check(thigh_cm is null or thigh_cm > 0),
 body_fat_percent numeric(4,1) check(body_fat_percent is null or body_fat_percent between 0 and 100),
 goal text,
 notes text,
 created_at timestamptz not null default now()
);
create index if not exists idx_v8_assessments_trainer_date on public.v8_student_assessments(trainer_id,assessed_on);
create index if not exists idx_v8_assessments_student_date on public.v8_student_assessments(student_id,assessed_on);
alter table public.v8_student_assessments enable row level security;
create policy "V8 trainer reads own assessments" on public.v8_student_assessments for select to authenticated using ((select auth.uid())=trainer_id);
create policy "V8 trainer creates own assessments" on public.v8_student_assessments for insert to authenticated with check ((select auth.uid())=trainer_id);
create policy "V8 trainer updates own assessments" on public.v8_student_assessments for update to authenticated using ((select auth.uid())=trainer_id) with check ((select auth.uid())=trainer_id);
create policy "V8 trainer deletes own assessments" on public.v8_student_assessments for delete to authenticated using ((select auth.uid())=trainer_id);
