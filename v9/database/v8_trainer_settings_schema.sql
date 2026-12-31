-- V8 trainer settings. Apply only to a dedicated V8 Supabase project.
create table if not exists public.v8_trainer_settings (
 trainer_id uuid primary key references auth.users(id) on delete cascade,
 trainer_name text,
 app_name text not null default 'j•r Trainer',
 subtitle text,
 primary_color text not null default '#183d32' check(primary_color ~ '^#[0-9A-Fa-f]{6}$'),
 accent_color text not null default '#f2a45c' check(accent_color ~ '^#[0-9A-Fa-f]{6}$'),
 language text not null default 'Português' check(language in ('Português','English','Español')),
 default_session_minutes integer not null default 60 check(default_session_minutes in (30,45,60)),
 date_format text not null default 'pt' check(date_format in ('pt','iso')),
 theme text not null default 'light' check(theme in ('light','dark','system')),
 font_size text not null default 'normal' check(font_size in ('normal','large')),
 preferred_location text,
 updated_at timestamptz not null default now()
);
alter table public.v8_trainer_settings enable row level security;
create policy "V8 trainer reads own settings" on public.v8_trainer_settings for select to authenticated using ((select auth.uid())=trainer_id);
create policy "V8 trainer creates own settings" on public.v8_trainer_settings for insert to authenticated with check ((select auth.uid())=trainer_id);
create policy "V8 trainer updates own settings" on public.v8_trainer_settings for update to authenticated using ((select auth.uid())=trainer_id) with check ((select auth.uid())=trainer_id);
