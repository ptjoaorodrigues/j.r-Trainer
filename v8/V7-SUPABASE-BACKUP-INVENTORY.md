# J.R Trainer V7 — Inventário técnico de backup (20-12-2026)

> Snapshot de referência para reconstrução independente da V8. Não é um dump completo nem restaura o projeto sozinho. Não contém dados pessoais, passwords, tokens OAuth ou secrets.

## Projeto de origem
- Nome: jr-trainer-v7
- Supabase project ref: ejhxlcaockjxcqjmvbqc
- Região: eu-west-1
- API URL: https://ejhxlcaockjxcqjmvbqc.supabase.co
- Dashboard: https://supabase.com/dashboard/project/ejhxlcaockjxcqjmvbqc
- Estado referido previamente: ACTIVE_HEALTHY

## Tabelas public e colunas principais
- profiles: id (FK auth.users), full_name, role (trainer/student), created_at
- students: id, trainer_id, full_name, email, phone, objective, level, modality, location, notes, active, birth_date, height_cm, weight_kg, frequency, session_duration, start_date, monthly_fee, emergency_contact, photo, active_plan, sessions_remaining, payment_status, created_at
- sessions: id, trainer_id, student_id, session_date, start_time, duration_minutes (30/45/60/90), location, status, notes, created_at, session_type, second_student_id, group_link
- payments: id, trainer_id, student_id, amount, due_date, paid_date, description, status, payment_method, notes, created_at, period, receipt_reference
- training_plans: id, trainer_id, student_id, title, objective, level, frequency, duration_weeks, plan_data (jsonb), active, created_at, plan_type, start_date, end_date, split_type, equipment, restrictions
- exercises: id, trainer_id, name, muscle_group, equipment, instructions, video_url, created_at, english_name, secondary_muscles, category, difficulty, common_errors
- messages: id, trainer_id, student_id, subject, body, read_at, created_at, channel, status, sent_at
- availability: id, trainer_id, weekday (0-6), start_time, end_time, unavailable, label, student_id
- google_calendar_oauth_tokens: id (constrained to 1), encrypted_tokens, updated_at. Internal/Edge Function only; RLS enabled, no client policy.
- google_calendar_session_sync: session_id (PK/FK sessions), google_event_id, sync_status (pending/synced/error/deleted), last_synced_at, last_error, updated_at, trainer_id, calendar_id. Internal/Edge Function only; RLS enabled, no client policy.
- google_calendar_connection_metadata: id (constrained to 1), calendar_id, calendar_summary (default j•r Trainer - Treinos), created_at, updated_at. Internal/Edge Function only; RLS enabled, no client policy.

## Segurança / políticas observadas
- RLS enabled on all public tables listed.
- Policies for authenticated:
  - profiles: profile self access; id = (select auth.uid()) for USING and WITH CHECK
  - students, sessions, payments, training_plans, exercises, messages, availability: trainer owns [table]; trainer_id = (select auth.uid()) for USING and WITH CHECK
  - No client policies on the 3 Google Calendar internal tables.
- OAuth token table stores an encrypted token bundle. Do not copy token material into GitHub or this backup.
- SQL function: public.delete_student_with_sessions(p_student_id uuid), returns integer, checks auth.uid(), deletes this trainer's related sessions (student_id or second_student_id), then the owned student; SECURITY INVOKER as noted in prior review.
- Function definition and exact policies are retained only as a descriptive snapshot here; export through Supabase CLI/dashboard is still needed for a true SQL restoration pack.

## Índices
Primary-key indexes on each public table; FK covering indexes:
idx_availability_student_id, idx_availability_trainer_id, idx_exercises_trainer_id, idx_messages_student_id, idx_messages_trainer_id, idx_payments_student_id, idx_payments_trainer_id, idx_sessions_second_student_id, idx_sessions_student_id, idx_sessions_trainer_id, idx_students_trainer_id, idx_training_plans_student_id, idx_training_plans_trainer_id.

## Migrations currently recorded
- 20261220141238 jr_trainer_v7_initial_schema
- 20261220153733 sync_v7_sessions_and_student_profile
- 20261220193521 google_calendar_oauth_token_storage
- 20261220203958 google_calendar_session_sync_map
- 20261220204116 google_calendar_connection_metadata
- 20261220204248 google_calendar_session_sync_map
- 20261220205058 repair_google_calendar_sync_mapping_columns
- 20261220211937 optimize_rls_auth_uid_initplan_v7
- 20261220212111 add_fk_covering_indexes_v7
- 20261220213256 v7_atomic_student_delete

## Edge Functions observadas (ACTIVE)
- google-calendar-oauth v9 — verify_jwt=false (OAuth redirect/callback; function must handle its own flow security)
- google-calendar-setup v2 — verify_jwt=true
- google-calendar-sync v3 — verify_jwt=true

## O que falta para um backup completo
1. SQL dump de schema + dados (via Supabase CLI / Database > Backups; export separado conforme o plano permite).
2. Auth user/account export e configurações Auth — não incluídos no inventário.
3. Storage buckets/objects e policies — verificar se existem ficheiros e exportar separadamente.
4. Código fonte integral das Edge Functions, incluindo ficheiros auxiliares.
5. Lista de secrets/configuração das Functions sem revelar os valores; reintroduzir os secrets manualmente no destino.
6. Configuração OAuth Google (redirect URIs, client setup) e calendar ID; nunca copiar tokens ativos.
7. Dados app exportados em JSON já guardados localmente pelo utilizador, mas esse ficheiro é separado e contém dados sensíveis.

## Próximo passo seguro
Fazer o dump SQL oficial e guardar localmente; depois decidir se a V8 usa um projeto Supabase novo ou desenvolve primeiro com dados fictícios. Não alterar V7 nem reutilizar tokens/segredos em V8.
