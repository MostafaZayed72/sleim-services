-- Sleim Services (شركة سليم لصيانة الأجهزة المنزلية) - Supabase Schema
-- Run this SQL in your Supabase SQL Editor

-- 1. Services Table
create table if not exists public.services (
  id text primary key,
  title text not null,
  description text not null,
  image text not null,
  icon text not null default 'tools',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Gallery Table
create table if not exists public.gallery (
  id text primary key,
  src text not null,
  title text not null,
  category text not null,
  alt text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Testimonials Table
create table if not exists public.testimonials (
  id text primary key,
  name text not null,
  area text not null,
  service text not null,
  rating integer not null default 5 check (rating >= 1 and rating <= 5),
  quote text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Articles Table
create table if not exists public.articles (
  id text primary key,
  slug text not null unique,
  title text not null,
  category text not null,
  read_time text not null default '٤ دقائق قراءة',
  published_at text not null,
  image text not null,
  excerpt text not null,
  seo_title text not null default '',
  seo_description text not null default '',
  keywords text not null default '',
  content jsonb not null default '[]'::jsonb,
  sections jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (public read, server service_role writes)
alter table public.services enable row level security;
alter table public.gallery enable row level security;
alter table public.testimonials enable row level security;
alter table public.articles enable row level security;

create policy "Public read services" on public.services for select using (true);
create policy "Public read gallery" on public.gallery for select using (true);
create policy "Public read testimonials" on public.testimonials for select using (true);
create policy "Public read articles" on public.articles for select using (true);
