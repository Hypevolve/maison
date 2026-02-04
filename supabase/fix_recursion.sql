-- FIX RECURSION SCRIPT
-- Run this in Supabase SQL Editor to resolve the "infinite recursion" error.

-- 1. Create a secure function to check admin status
-- SECURITY DEFINER allows this function to bypass RLS policies when querying the table
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Drop the problematic recursive policies
DROP POLICY IF EXISTS "Admins full access to content" ON public.content;
DROP POLICY IF EXISTS "Admins can read all profiles" ON public.profiles;

-- 3. Re-create policies using the new function (breaking the loop)

-- Policy for Content table
CREATE POLICY "Admins full access to content" 
ON public.content FOR ALL USING (
  public.is_admin()
);

-- Policy for Profiles table
CREATE POLICY "Admins can read all profiles" 
ON public.profiles FOR SELECT USING (
  public.is_admin()
);
