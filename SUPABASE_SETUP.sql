-- Mayat Study Notes (FCPaed SA Part II) — Supabase Cloud Sync Schema
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  state_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.user_progress enable row level security;
drop policy if exists "Users manage own progress only" on public.user_progress;
create policy "Users manage own progress only"
  on public.user_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
