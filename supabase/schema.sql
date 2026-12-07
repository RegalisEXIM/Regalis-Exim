-- =============================================================
-- Regalis Exim — database schema for Supabase (free tier)
-- Run this once in Supabase: Dashboard -> SQL Editor -> New query
-- -> paste the whole file -> Run. It is safe to run again.
-- =============================================================

create extension if not exists "pgcrypto";

-- Site-wide settings (site name, contact details, SEO, colours...)
create table if not exists public.settings (
  key        text primary key,
  value      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Menus (header menu, footer columns, footer bottom links)
create table if not exists public.menus (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  location   text not null default 'footer',  -- header | footer | footer_bottom
  position   int  not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.menu_items (
  id         uuid primary key default gen_random_uuid(),
  menu_id    uuid not null references public.menus(id) on delete cascade,
  label      text not null,
  href       text not null default '/',
  position   int  not null default 0,
  new_tab    boolean not null default false,
  visible    boolean not null default true,
  created_at timestamptz not null default now()
);

-- Pages. slug '' (empty) is the home page.
create table if not exists public.pages (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique,
  title            text not null,
  meta_title       text,
  meta_description text,
  published        boolean not null default true,
  position         int not null default 0,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- Sections that make up each page, in order.
create table if not exists public.sections (
  id         uuid primary key default gen_random_uuid(),
  page_id    uuid not null references public.pages(id) on delete cascade,
  type       text not null,
  label      text,
  position   int  not null default 0,
  visible    boolean not null default true,
  data       jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists sections_page_idx on public.sections(page_id, position);

create table if not exists public.products (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  category    text,
  name        text not null,
  badge       text,
  subtitle    text,
  summary     text,
  description text,
  image_url   text,
  specs       jsonb not null default '[]'::jsonb,
  highlights  jsonb not null default '[]'::jsonb,
  position    int not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.posts (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  title        text not null,
  excerpt      text,
  content      text,
  cover_url    text,
  category     text,
  author       text,
  published    boolean not null default true,
  published_at timestamptz not null default now(),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.faqs (
  id         uuid primary key default gen_random_uuid(),
  question   text not null,
  answer     text not null,
  category   text,
  position   int not null default 0,
  visible    boolean not null default true,
  created_at timestamptz not null default now()
);

-- Enquiries submitted from the website's contact / quote forms
create table if not exists public.enquiries (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  phone      text,
  company    text,
  country    text,
  product    text,
  quantity   text,
  message    text,
  source     text,
  is_read    boolean not null default false,
  created_at timestamptz not null default now()
);

-- -------------------------------------------------------------
-- Security: Row Level Security ON, with no public policies.
-- The website talks to the database only from the server using
-- the service_role key, so nobody can read or write these tables
-- directly from a browser with the anon key.
-- -------------------------------------------------------------
alter table public.settings   enable row level security;
alter table public.menus      enable row level security;
alter table public.menu_items enable row level security;
alter table public.pages      enable row level security;
alter table public.sections   enable row level security;
alter table public.products   enable row level security;
alter table public.posts      enable row level security;
alter table public.faqs       enable row level security;
alter table public.enquiries  enable row level security;

-- -------------------------------------------------------------
-- Storage bucket for images uploaded from the admin panel.
-- Public read (so images show on the website); uploads happen
-- only from the server with the service_role key.
-- -------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;
