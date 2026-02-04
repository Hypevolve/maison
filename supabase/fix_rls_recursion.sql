-- ============================================================
-- FIX FOR RLS RECURSION ON PROFILES TABLE
-- ============================================================
-- The issue: The "Admins can read all profiles" policy queries 
-- the profiles table to check admin status, which triggers 
-- RLS again, causing infinite recursion and a 500 error.
--
-- The solution: Create a SECURITY DEFINER function that 
-- bypasses RLS to check admin status.
-- ============================================================

-- Step 1: Create a helper function that bypasses RLS
create or replace function public.is_admin(user_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = user_id and role = 'admin'
  );
$$;

-- Step 2: Drop ALL existing policies on profiles to start fresh
drop policy if exists "Users can read own profile" on public.profiles;
drop policy if exists "Admins can read all profiles" on public.profiles;
drop policy if exists "Public can read own profile" on public.profiles;
drop policy if exists "Allow individual read access" on public.profiles;

-- Step 3: Create new, non-recursive policies
-- Policy 1: Everyone can read their own profile
create policy "Users can read own profile"
on public.profiles for select
using (auth.uid() = id);

-- Policy 2: Admins can read all profiles (using the helper function)
create policy "Admins can read all profiles"
on public.profiles for select
using (public.is_admin(auth.uid()));

-- Policy 3: Allow users to update their own profile (optional, for completeness)
create policy "Users can update own profile"
on public.profiles for update
using (auth.uid() = id);

-- ============================================================
-- DONE! The profiles table should now work without recursion.
-- ============================================================
