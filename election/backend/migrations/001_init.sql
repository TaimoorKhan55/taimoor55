-- Supabase SQL migration: Initial schema + RLS policies
-- Run in Supabase SQL editor or psql against your database

create extension if not exists "uuid-ossp";
create extension if not exists pgcrypto;

-- Enums
create type role_enum as enum ('super_admin', 'election_creator', 'voter');
create type request_status as enum ('pending','approved','rejected');
create type election_status as enum ('draft','published','active','completed');
create type registration_status as enum ('registered','waitlisted','finalized');

-- profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role role_enum default 'voter',
  is_verified boolean default false,
  created_at timestamp with time zone default now()
);

-- creator_requests
create table public.creator_requests (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade,
  organization text,
  purpose text,
  status request_status default 'pending',
  rejection_reason text,
  reviewed_by uuid references public.profiles(id),
  created_at timestamp with time zone default now()
);

-- elections
create table public.elections (
  id uuid default uuid_generate_v4() primary key,
  creator_id uuid references public.profiles(id) on delete cascade,
  title text,
  description text,
  category text,
  status election_status default 'draft',
  start_date timestamptz,
  end_date timestamptz,
  registration_deadline timestamptz,
  max_voters integer,
  is_locked boolean default false,
  created_at timestamp with time zone default now()
);

-- candidates
create table public.candidates (
  id uuid default uuid_generate_v4() primary key,
  election_id uuid references public.elections(id) on delete cascade,
  name text,
  designation text,
  manifesto text,
  photo_url text,
  created_at timestamp with time zone default now()
);

-- voter_registrations
create table public.voter_registrations (
  id uuid default uuid_generate_v4() primary key,
  election_id uuid references public.elections(id) on delete cascade,
  voter_id uuid references public.profiles(id) on delete cascade,
  secret_id text unique,
  secret_id_sent boolean default false,
  status registration_status default 'registered',
  registered_at timestamp with time zone default now()
);

-- votes
create table public.votes (
  id uuid default uuid_generate_v4() primary key,
  election_id uuid references public.elections(id) on delete cascade,
  candidate_id uuid references public.candidates(id) on delete cascade,
  secret_id_hash text not null,
  cast_at timestamp with time zone default now(),
  constraint unique_vote_per_secret unique (election_id, secret_id_hash)
);

-- audit_logs
create table public.audit_logs (
  id uuid default uuid_generate_v4() primary key,
  action text,
  performed_by uuid references public.profiles(id),
  target_id uuid,
  metadata jsonb,
  ip_address text,
  created_at timestamp with time zone default now()
);

-- Enable RLS and basic policies
-- Helper: allow admin (super_admin)

-- PROFILES
alter table public.profiles enable row level security;
create policy "profiles_self_select" on public.profiles for select using (id = auth.uid());
create policy "profiles_self_update" on public.profiles for update using (id = auth.uid());
create policy "profiles_admin_select" on public.profiles for select using (
  exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin')
);

-- CREATOR REQUESTS
alter table public.creator_requests enable row level security;
create policy "creator_requests_insert_authenticated" on public.creator_requests for insert using (auth.role() = 'authenticated');
create policy "creator_requests_select_owner_or_admin" on public.creator_requests for select using (
  user_id = auth.uid() or exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin')
);
create policy "creator_requests_admin_update" on public.creator_requests for update using (
  exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin')
);

-- ELECTIONS
alter table public.elections enable row level security;
create policy "elections_insert_creator_or_admin" on public.elections for insert using (
  exists(select 1 from public.profiles p where p.id = auth.uid() and (p.role = 'election_creator' or p.role = 'super_admin'))
);
create policy "elections_select_public_or_owner_admin" on public.elections for select using (
  status = 'published' or creator_id = auth.uid() or exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin')
);
create policy "elections_update_owner_or_admin" on public.elections for update using (
  creator_id = auth.uid() or exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin')
);
create policy "elections_delete_admin" on public.elections for delete using (
  exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin')
);

-- CANDIDATES
alter table public.candidates enable row level security;
create policy "candidates_select_public_or_owner_admin" on public.candidates for select using (
  exists(select 1 from public.elections e where e.id = election_id and (e.status = 'published' or e.creator_id = auth.uid())) or exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin')
);
create policy "candidates_modify_owner_or_admin" on public.candidates for insert, update, delete using (
  exists(select 1 from public.elections e where e.id = election_id and e.creator_id = auth.uid()) or exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin')
);

-- VOTER_REGISTRATIONS
alter table public.voter_registrations enable row level security;
create policy "voter_registrations_insert_self" on public.voter_registrations for insert using (voter_id = auth.uid());
create policy "voter_registrations_select_owner_creator_admin" on public.voter_registrations for select using (
  voter_id = auth.uid() or exists(select 1 from public.elections e where e.id = election_id and e.creator_id = auth.uid()) or exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin')
);
create policy "voter_registrations_update_creator_admin" on public.voter_registrations for update using (
  exists(select 1 from public.elections e where e.id = election_id and e.creator_id = auth.uid()) or exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin')
);

-- VOTES
alter table public.votes enable row level security;
-- Disallow direct access from client; only server (service role) may write/read or admins
create policy "votes_admin_select" on public.votes for select using (
  exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin')
);
create policy "votes_block_clients" on public.votes for insert using (false);
create policy "votes_block_clients_update" on public.votes for update using (false);
create policy "votes_block_clients_delete" on public.votes for delete using (false);

-- AUDIT_LOGS
alter table public.audit_logs enable row level security;
create policy "audit_logs_admin" on public.audit_logs for select using (
  exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin')
);
create policy "audit_logs_block_clients_insert" on public.audit_logs for insert using (false);

-- Indexes
create index on public.voter_registrations(election_id);
create index on public.votes(election_id);

-- Notes:
-- - Vote insertion/validation should be done server-side using the Supabase service role key
--   after verifying the secret ID exists in voter_registrations and hashing the secret.
-- - The RLS policies intentionally block direct client writes to votes/audit_logs; server inserts
--   bypass RLS when using the service role key.
