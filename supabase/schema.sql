-- Calder Jewels — Supabase setup
-- Run this once in your Supabase project's SQL Editor
-- (Dashboard -> SQL Editor -> New query -> paste -> Run)

-- 1. Profiles table: one row per auth user, holds role + contact info
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text,
  phone text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Users can read their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

-- Helper to check admin status without RLS recursion: a policy on
-- public.profiles that queries public.profiles directly inside its own
-- USING clause causes Postgres error 42P17 ("infinite recursion detected
-- in policy"). A security definer function bypasses RLS for its internal
-- query, breaking the recursion.
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and role = 'admin'
  );
$$;

-- Admins can read every profile (used by /admin dashboard)
create policy "Admins can view all profiles"
  on public.profiles for select
  using (public.is_admin());

-- Users can update their own profile (e.g. full_name), but not their role
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 2. Auto-create a profile row whenever a new auth user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, phone)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.email,
    new.phone
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3. Promote your own account to admin after you sign up once, e.g.:
-- update public.profiles set role = 'admin' where email = 'you@example.com';

-- If you signed up BEFORE running this script, the trigger above didn't
-- exist yet and no profile row was created for you. Back it in manually
-- (find your id/email via `select id, email from auth.users;`), e.g.:
-- insert into public.profiles (id, email, role)
-- values ('<id from auth.users>', 'you@example.com', 'admin')
-- on conflict (id) do update set role = 'admin';
