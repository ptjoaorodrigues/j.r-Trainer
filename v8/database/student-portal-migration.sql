-- J.R Trainer V8 Student Portal — additive migration (no existing records altered)
-- Student accounts are linked only when their authenticated email matches an active
-- student record's email. Trainers retain their existing trainer_id RLS access.

create table if not exists public.student_portal_accounts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null unique references public.students(id) on delete cascade,
  auth_user_id uuid not null unique references auth.users(id) on delete cascade,
  trainer_id uuid not null references auth.users(id) on delete cascade,
  linked_email text not null,
  created_at timestamptz not null default now()
);

alter table public.student_portal_accounts enable row level security;
revoke all on public.student_portal_accounts from anon, authenticated;

create or replace function public.link_my_student_portal()
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_uid uuid := auth.uid();
  v_email text := lower(trim(coalesce(auth.jwt()->>'email','')));
  v_student public.students%rowtype;
begin
  if v_uid is null or v_email = '' then
    raise exception 'É necessário iniciar sessão com email.';
  end if;

  select * into v_student
  from public.students
  where lower(trim(coalesce(email,''))) = v_email
    and active = true
  limit 1;

  if not found then
    raise exception 'Não existe um aluno ativo com este email. Contacta o teu treinador para confirmar o email da ficha.';
  end if;

  insert into public.student_portal_accounts(student_id,auth_user_id,trainer_id,linked_email)
  values(v_student.id,v_uid,v_student.trainer_id,v_email)
  on conflict(student_id) do update
    set auth_user_id=excluded.auth_user_id,
        trainer_id=excluded.trainer_id,
        linked_email=excluded.linked_email
    where public.student_portal_accounts.auth_user_id=excluded.auth_user_id;

  if not exists(select 1 from public.student_portal_accounts where student_id=v_student.id and auth_user_id=v_uid) then
    raise exception 'Este aluno já tem uma conta ligada. Contacta o treinador para recuperar o acesso.';
  end if;

  return jsonb_build_object('student_id',v_student.id,'student_name',v_student.full_name);
end;
$$;

revoke all on function public.link_my_student_portal() from public, anon;
grant execute on function public.link_my_student_portal() to authenticated;

create or replace function public.get_my_student_training_plans()
returns jsonb
language sql
security definer
set search_path = public, auth
as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id',p.id,'title',p.title,'objective',p.objective,'level',p.level,
    'frequency',p.frequency,'duration_weeks',p.duration_weeks,
    'plan_data',p.plan_data,'plan_type',p.plan_type,'split_type',p.split_type,
    'equipment',p.equipment,'restrictions',p.restrictions,
    'start_date',p.start_date,'end_date',p.end_date,'created_at',p.created_at
  ) order by p.created_at desc),'[]'::jsonb)
  from public.training_plans p
  join public.student_portal_accounts a on a.student_id=p.student_id
  where a.auth_user_id=auth.uid() and p.active=true;
$$;

revoke all on function public.get_my_student_training_plans() from public, anon;
grant execute on function public.get_my_student_training_plans() to authenticated;
