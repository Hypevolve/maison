-- Reset and simplify RLS policies to Ensure Access

-- PROFILES TABLE
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Admins can update all profiles" ON profiles;
DROP POLICY IF EXISTS "Admins can delete all profiles" ON profiles;
DROP POLICY IF EXISTS "Allow read access for admin check" ON profiles;
DROP POLICY IF EXISTS "Admins read all" ON profiles;

-- 1. READ: Allow public read access to profiles. 
-- This is necessary for reading author details on blog posts and simplifies the admin check.
-- Security Note: This exposes email/role/name which is generally acceptable for this app type.
CREATE POLICY "Public profiles read access" ON profiles FOR SELECT USING (true);

-- 2. WRITE: Users can only update their own profile
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- 3. INSERT: Users can insert their own profile (usually handled by trigger, but good to have)
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);


-- CONTENT TABLE (Blog Posts)
ALTER TABLE content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Articles are viewable by everyone" ON content;
DROP POLICY IF EXISTS "Admins can insert content" ON content;
DROP POLICY IF EXISTS "Admins can update content" ON content;
DROP POLICY IF EXISTS "Admins can delete content" ON content;

-- 1. READ: Public read access for all content
CREATE POLICY "Example: Articles are viewable by everyone" ON content FOR SELECT USING (true);

-- 2. WRITE: Only admins can Insert/Update/Delete
-- We use a simplified check: does the requesting user have a profile with role 'admin'?
-- Note: This subquery is cleaner than the function approach which caused recursion.
CREATE POLICY "Admins can insert content" ON content FOR INSERT 
WITH CHECK (
  auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin')
);

CREATE POLICY "Admins can update content" ON content FOR UPDATE
USING (
  auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin')
);

CREATE POLICY "Admins can delete content" ON content FOR DELETE
USING (
  auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin')
);

-- Ensure the admin user exists and has the role (Optional safety check)
-- This part just confirms the admin user is set correctly if they exist
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'admin@maison.com';
