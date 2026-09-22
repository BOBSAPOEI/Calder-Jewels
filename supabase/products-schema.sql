-- Calder Jewels — Product catalog setup
-- Run this once in your Supabase project's SQL Editor, after schema.sql
-- (Dashboard -> SQL Editor -> New query -> paste -> Run)

-- 1. Products table
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null check (category in ('Cincin', 'Kalung', 'Gelang', 'Anting')),
  price bigint not null check (price >= 0),
  compare_at_price bigint check (compare_at_price is null or compare_at_price >= 0),
  description text not null default '',
  materials text[] not null default '{}',
  sizes text[] not null default '{}',
  images text[] not null default '{}',
  is_new boolean not null default false,
  is_featured boolean not null default false,
  rating numeric(2, 1) not null default 5.0,
  review_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.products enable row level security;

-- Anyone (including logged-out visitors) can read the catalog
create policy "Public can view products"
  on public.products for select
  using (true);

-- Only admins can create, edit, or delete products
create policy "Admins can insert products"
  on public.products for insert
  with check (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

create policy "Admins can update products"
  on public.products for update
  using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  )
  with check (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

create policy "Admins can delete products"
  on public.products for delete
  using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- Keep updated_at current on every edit
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_products_updated_at on public.products;
create trigger set_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- 2. Storage bucket for product images (public read, admin write)
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Public can view product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "Admins can upload product images"
  on storage.objects for insert
  with check (
    bucket_id = 'product-images'
    and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

create policy "Admins can delete product images"
  on storage.objects for delete
  using (
    bucket_id = 'product-images'
    and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- 3. (Optional) Seed the table with the current static demo catalog
-- so the admin has something to edit right away instead of an empty
-- list. Safe to skip — the storefront falls back to the same demo
-- data automatically until this table has rows.
--
-- insert into public.products (slug, name, category, price, compare_at_price, description, materials, sizes, images, is_new, is_featured, rating, review_count)
-- values (...);
