-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- CLEAN UP: Drop everything in the correct order
-- ============================================================
drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user cascade;
drop function if exists public.is_admin cascade;
drop table if exists public.schedules cascade;
drop table if exists public.announcements cascade;
drop table if exists public.videos cascade;
drop table if exists public.profiles cascade;
drop type if exists public.user_role cascade;


-- ============================================================
-- 1. PROFILES TABLE (must be created FIRST)
-- ============================================================
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text unique not null,
  full_name text,
  role text check (role in ('admin', 'student')) default 'student',
  is_active boolean default true,
  current_session_id text,
  last_login timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.profiles enable row level security;


-- ============================================================
-- HELPER FUNCTION: is_admin()
-- Created AFTER profiles table so the reference is valid.
-- Uses security definer to bypass RLS (avoids infinite recursion).
-- ============================================================
create or replace function public.is_admin()
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  return exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
end;
$$;


-- ============================================================
-- PROFILES RLS POLICIES
-- ============================================================

-- Any authenticated user can read ANY profile
create policy "Authenticated users can read profiles"
  on profiles for select
  using (auth.role() = 'authenticated');

-- Users can update their OWN profile (last_login, session, etc.)
create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

-- Admins can insert profiles
create policy "Admins can insert profiles"
  on profiles for insert
  with check (public.is_admin());

-- Admins can update ANY profile
create policy "Admins can update any profile"
  on profiles for update
  using (public.is_admin());


-- ============================================================
-- TRIGGER: Auto-create a profile when a new auth user is created
-- ============================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'role', 'student')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- ============================================================
-- 2. VIDEOS TABLE
-- ============================================================
create table public.videos (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  category text not null,
  thumbnail_url text,
  video_provider text default 'youtube',
  video_id text not null,
  video_url text not null,
  duration integer default 0,
  views integer default 0,
  level text check (level in ('beginner', 'intermediate', 'advanced')) default 'beginner',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.videos enable row level security;

create policy "Authenticated users can view videos"
  on videos for select
  using (auth.role() = 'authenticated');

create policy "Admins can insert videos"
  on videos for insert
  with check (public.is_admin());

create policy "Admins can update videos"
  on videos for update
  using (public.is_admin());

create policy "Admins can delete videos"
  on videos for delete
  using (public.is_admin());


-- ============================================================
-- 3. ANNOUNCEMENTS TABLE
-- ============================================================
create table public.announcements (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  content text not null,
  type text check (type in ('holiday', 'tournament', 'training', 'schedule')),
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.announcements enable row level security;

create policy "Authenticated users can view announcements"
  on announcements for select
  using (auth.role() = 'authenticated');

create policy "Admins can insert announcements"
  on announcements for insert
  with check (public.is_admin());

create policy "Admins can update announcements"
  on announcements for update
  using (public.is_admin());

create policy "Admins can delete announcements"
  on announcements for delete
  using (public.is_admin());


-- ============================================================
-- 4. SCHEDULES TABLE
-- ============================================================
create table public.schedules (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  date date not null,
  time_start time not null,
  time_end time not null,
  location text not null,
  batch text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.schedules enable row level security;

create policy "Authenticated users can view schedules"
  on schedules for select
  using (auth.role() = 'authenticated');

create policy "Admins can insert schedules"
  on schedules for insert
  with check (public.is_admin());

create policy "Admins can update schedules"
  on schedules for update
  using (public.is_admin());

create policy "Admins can delete schedules"
  on schedules for delete
  using (public.is_admin());


-- ============================================================
-- 5. GALLERY TABLE
-- ============================================================
create table public.gallery (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  category text,
  image_url text not null,
  file_path text not null,
  aspect_ratio text default 'square',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.gallery enable row level security;

create policy "Anyone can view gallery"
  on gallery for select
  using (true);

create policy "Admins can insert gallery items"
  on gallery for insert
  with check (public.is_admin());

create policy "Admins can update gallery items"
  on gallery for update
  using (public.is_admin());

create policy "Admins can delete gallery items"
  on gallery for delete
  using (public.is_admin());


-- ============================================================
-- 6. STORAGE POLICIES (For 'gallery' bucket)
-- Note: Ensure you have created a public bucket named 'gallery' in Supabase Dashboard
-- ============================================================

-- Allow public read access to the gallery bucket
create policy "Public Access to Gallery"
  on storage.objects for select
  using (bucket_id = 'gallery');

-- Allow admins to upload to the gallery bucket
create policy "Admins can upload to Gallery"
  on storage.objects for insert
  with check (bucket_id = 'gallery' and public.is_admin());

-- Allow admins to update files in the gallery bucket
create policy "Admins can update Gallery"
  on storage.objects for update
  using (bucket_id = 'gallery' and public.is_admin());

-- Allow admins to delete files in the gallery bucket
create policy "Admins can delete from Gallery"
  on storage.objects for delete
  using (bucket_id = 'gallery' and public.is_admin());
