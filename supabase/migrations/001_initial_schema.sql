-- GAMEHUB Stage 7: User Profiles, Favorites & Recently Played
-- Run this migration in your Supabase SQL Editor.

-- 1. Profiles table
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Auto-create profile on user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, username, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Favorites table
create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  game_id text not null,
  created_at timestamptz not null default now(),
  unique (user_id, game_id)
);

create index if not exists idx_favorites_user_id on public.favorites(user_id);

alter table public.favorites enable row level security;

create policy "Users can view their own favorites"
  on public.favorites for select
  using (auth.uid() = user_id);

create policy "Users can add their own favorites"
  on public.favorites for insert
  with check (auth.uid() = user_id);

create policy "Users can remove their own favorites"
  on public.favorites for delete
  using (auth.uid() = user_id);

-- 3. Recently Played table
create table if not exists public.recently_played (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  game_id text not null,
  last_played_at timestamptz not null default now(),
  unique (user_id, game_id)
);

create index if not exists idx_recently_played_user_id on public.recently_played(user_id);
create index if not exists idx_recently_played_last_played on public.recently_played(last_played_at desc);

alter table public.recently_played enable row level security;

create policy "Users can view their own recently played"
  on public.recently_played for select
  using (auth.uid() = user_id);

create policy "Users can insert their own recently played"
  on public.recently_played for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own recently played"
  on public.recently_played for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
