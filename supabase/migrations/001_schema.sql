-- PsicoGuía — Schema

create extension if not exists "unaccent";

-- Categories
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  icon text not null default '🧠',
  color text not null default '#6366f1',
  bg_color text not null default '#eef2ff',
  is_diagnostic boolean not null default true,
  description text not null default '',
  "order" int not null default 0
);

-- Disorders / Problemáticas
create table if not exists disorders (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references categories(id) on delete cascade,
  name text not null,
  short_name text not null,
  slug text not null unique,
  dsm_code text,
  description text not null default '',
  dsm_criteria jsonb,
  prevalence_notes text,
  differential_notes text,
  "order" int not null default 0
);

-- Session guides
create table if not exists session_guides (
  id uuid primary key default gen_random_uuid(),
  disorder_id uuid not null references disorders(id) on delete cascade,
  phase text not null check (phase in ('evaluacion','inicio','nucleo','consolidacion')),
  title text not null,
  content text not null default '',
  objectives text[] not null default '{}',
  "order" int not null default 0
);

-- Techniques
create table if not exists techniques (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null default '',
  instructions text not null default '',
  therapeutic_approach text[] not null default '{}',
  duration_minutes int,
  materials text[] not null default '{}'
);

-- Disorder ↔ Technique (M2M)
create table if not exists disorder_techniques (
  disorder_id uuid not null references disorders(id) on delete cascade,
  technique_id uuid not null references techniques(id) on delete cascade,
  recommended_phase text,
  notes text,
  primary key (disorder_id, technique_id)
);

-- Resources
create table if not exists resources (
  id uuid primary key default gen_random_uuid(),
  disorder_id uuid references disorders(id) on delete set null,
  name text not null,
  type text not null default 'otro' check (type in ('escala','registro','folleto','libro','web','otro')),
  description text not null default '',
  url text
);

-- Personal notes
create table if not exists personal_notes (
  id uuid primary key default gen_random_uuid(),
  disorder_id uuid not null references disorders(id) on delete cascade,
  content text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Full-text search index (Spanish)
create index if not exists disorders_fts on disorders
  using gin(to_tsvector('spanish', coalesce(name,'') || ' ' || coalesce(description,'')));

create index if not exists techniques_fts on techniques
  using gin(to_tsvector('spanish', coalesce(name,'') || ' ' || coalesce(description,'')));

-- RLS (Row Level Security) — open for single-user local use
alter table categories enable row level security;
alter table disorders enable row level security;
alter table session_guides enable row level security;
alter table techniques enable row level security;
alter table disorder_techniques enable row level security;
alter table resources enable row level security;
alter table personal_notes enable row level security;

create policy "Allow all for authenticated" on categories for all using (auth.role() = 'authenticated');
create policy "Allow all for authenticated" on disorders for all using (auth.role() = 'authenticated');
create policy "Allow all for authenticated" on session_guides for all using (auth.role() = 'authenticated');
create policy "Allow all for authenticated" on techniques for all using (auth.role() = 'authenticated');
create policy "Allow all for authenticated" on disorder_techniques for all using (auth.role() = 'authenticated');
create policy "Allow all for authenticated" on resources for all using (auth.role() = 'authenticated');
create policy "Allow all for authenticated" on personal_notes for all using (auth.role() = 'authenticated');
