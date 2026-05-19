-- Run this in your Supabase SQL Editor
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  service text not null,
  appointment_date date not null,
  email text,
  message text,
  created_at timestamptz not null default now()
);

alter table public.appointments enable row level security;

-- Service role bypasses RLS; block anonymous reads/writes
create policy "No public access"
  on public.appointments
  for all
  using (false)
  with check (false);
