-- ProjectAdda Production Schema
-- Run this in Supabase Dashboard -> SQL Editor

-- 1. Projects Table
create table if not exists public.projects (
  id text primary key,
  title text not null,
  slug text unique not null,
  short_description text not null,
  full_description text not null,
  category text not null,
  price integer not null,
  discount_price integer,
  tech_stack text[] default '{}',
  features text[] default '{}',
  thumbnail_url text default '/images/placeholder.jpg',
  gallery_urls text[] default '{}',
  rating numeric default 5.0,
  reviews_count integer default 1,
  downloads integer default 0,
  is_featured boolean default false,
  difficulty text default 'Intermediate',
  deliverables text[] default '{}',
  created_at timestamptz default now()
);

-- 2. Daily Quiz Questions Table
create table if not exists public.daily_questions (
  id uuid primary key default gen_random_uuid(),
  q text not null,
  options text[] not null,
  answer integer not null,
  created_at timestamptz default now()
);

-- 3. User Game Points & Streak Table
create table if not exists public.user_stats (
  email text primary key,
  points integer default 0,
  streak integer default 0,
  last_play_date text,
  updated_at timestamptz default now()
);

-- 4. Internship Applications Table
create table if not exists public.internship_applications (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  role text not null,
  college text not null,
  phone text not null,
  created_at timestamptz default now()
);

-- 5. Orders / Purchases Table
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  project_id text not null,
  project_title text not null,
  amount integer not null,
  payment_id text not null,
  status text default 'paid',
  created_at timestamptz default now()
);

-- Enable Row Level Security (public read for projects & daily_questions)
alter table public.projects enable row level security;
alter table public.daily_questions enable row level security;
alter table public.user_stats enable row level security;
alter table public.internship_applications enable row level security;
alter table public.orders enable row level security;

create policy "Public read projects" on public.projects for select using (true);
create policy "Admin write projects" on public.projects
  for all using ((auth.jwt() ->> 'email') = 'seekhseshuruaat@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'seekhseshuruaat@gmail.com');

create policy "Public read daily_questions" on public.daily_questions for select using (true);
create policy "Admin write daily_questions" on public.daily_questions
  for all using ((auth.jwt() ->> 'email') = 'seekhseshuruaat@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'seekhseshuruaat@gmail.com');

create policy "Users manage own stats" on public.user_stats
  for all using ((auth.jwt() ->> 'email') = email)
  with check ((auth.jwt() ->> 'email') = email);

create policy "Users submit own internships" on public.internship_applications
  for insert with check ((auth.jwt() ->> 'email') = email);
create policy "Admin read internships" on public.internship_applications
  for select using ((auth.jwt() ->> 'email') = 'seekhseshuruaat@gmail.com');

create policy "Users read own orders" on public.orders
  for select using ((auth.jwt() ->> 'email') = email or (auth.jwt() ->> 'email') = 'seekhseshuruaat@gmail.com');
create policy "Users create own orders" on public.orders
  for insert with check ((auth.jwt() ->> 'email') = email);
