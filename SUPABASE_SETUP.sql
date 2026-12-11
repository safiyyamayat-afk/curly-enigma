-- Mayat Study Notes (FCPaed SA Part II) — Supabase Cloud Sync Schema
-- 1. Create a free project at https://supabase.com
-- 2. Open SQL Editor -> New Query -> Paste & Run this script
-- 3. Copy your Project URL & Publishable/Anon Key (Settings -> API)
-- 4. Paste them into Profile & Cloud Sync inside the app (or into window.MAYAT_SUPABASE_CONFIG at line 14 of index.html for all registrars)

create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  state_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;

drop policy if exists "Users manage own progress only" on public.user_progress;
create policy "Users manage own progress only"
  on public.user_progress
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
