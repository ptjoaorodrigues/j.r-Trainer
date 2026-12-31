-- J.R Trainer V8 — preflight / integridade do módulo de alunos
-- Executar APENAS no projeto Supabase exclusivo V8, após aplicar v8_students_schema.sql.
-- Este script é somente leitura: não insere, altera nem elimina registos.
-- Resultado esperado: tabela existe, RLS está ativo, quatro políticas estão presentes,
-- trainer_id referencia auth.users e índices de apoio existem.

select
  to_regclass('public.v8_students') as students_table,
  case when c.relrowsecurity then 'RLS ativo' else 'ERRO: RLS inativo' end as rls_status
from pg_class c
join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relname='v8_students';

select policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname='public' and tablename='v8_students'
order by cmd, policyname;

select
  conname,
  pg_get_constraintdef(oid) as constraint_definition
from pg_constraint
where conrelid='public.v8_students'::regclass
order by contype, conname;

select indexname, indexdef
from pg_indexes
where schemaname='public' and tablename='v8_students'
order by indexname;

-- Diagnóstico de registos existentes: idealmente não executar antes da validação Auth/RLS.
-- Se já houver dados, confirma se algum trainer_id não corresponde a utilizador Auth.
select count(*) as rows_without_auth_owner
from public.v8_students s
left join auth.users u on u.id=s.trainer_id
where u.id is null;

-- Verificar duplicados de nome por treinador (alerta, não necessariamente erro):
select trainer_id, lower(trim(full_name)) as normalized_name, count(*) as duplicate_count
from public.v8_students
group by trainer_id, lower(trim(full_name))
having count(*) > 1
order by duplicate_count desc;
