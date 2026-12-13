-- Run this SQL in your Supabase Project -> SQL Editor
-- Creates the commercial transport enquiries table with strict Row-Level Security (RLS).

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_name text not null,
  mobile text not null,
  email text,
  pickup_location text not null,
  delivery_location text not null,
  vehicle_preference text,
  cargo_type text not null,
  cargo_weight text,
  requirements text,
  source_page text,
  status text not null default 'new' check (status in ('new', 'quoted', 'booked', 'closed')),
  admin_notes text default ''
);

-- Enable Row-Level Security
alter table public.enquiries enable row level security;

-- 1. Allow public website visitors (anon) and signed-in users to submit new quote enquiries ONLY
create policy "Allow public insert of enquiries"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (
    char_length(trim(customer_name)) >= 2
    and char_length(trim(mobile)) >= 10
    and char_length(trim(pickup_location)) >= 1
    and char_length(trim(delivery_location)) >= 1
    and char_length(trim(cargo_type)) >= 1
  );

-- 2. Only authenticated admin users can read enquiries
create policy "Allow authenticated select on enquiries"
  on public.enquiries
  for select
  to authenticated
  using (true);

-- 3. Only authenticated admin users can update status / notes
create policy "Allow authenticated update on enquiries"
  on public.enquiries
  for update
  to authenticated
  using (true)
  with check (true);

-- 4. Only authenticated admin users can delete enquiries
create policy "Allow authenticated delete on enquiries"
  on public.enquiries
  for delete
  to authenticated
  using (true);

-- IMPORTANT SECURITY STEP IN SUPABASE DASHBOARD:
-- Go to Authentication -> Providers -> Email -> Turn OFF "Enable signups" (or keep invite-only),
-- and create your admin login manually under Authentication -> Users -> "Add user".
