-- Supabase schema for residential portal

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('admin', 'resident')),
  unit_number text,
  created_at timestamptz default now()
);

create table if not exists notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  published_at timestamptz default now(),
  created_by uuid references profiles(id)
);

create table if not exists maintenance_tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  status text not null check (status in ('open', 'assigned', 'closed')),
  scheduled_for date,
  created_at timestamptz default now(),
  created_by uuid references profiles(id)
);

create table if not exists service_requests (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  details text,
  status text not null check (status in ('pending', 'approved', 'rejected')),
  requested_by uuid references profiles(id),
  created_at timestamptz default now()
);

create table if not exists resident_maintenance (
  id uuid primary key default gen_random_uuid(),
  resident_id uuid references profiles(id) on delete cascade,
  maintenance_task_id uuid references maintenance_tasks(id) on delete cascade,
  created_at timestamptz default now()
);
