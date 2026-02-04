-- FORCE RESET of RLS Policies to fix "Policy already exists" errors

-- 1. Disable RLS temporarily to ensure no locks (optional, but good practice)
ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE content DISABLE ROW LEVEL SECURITY;

-- 2. Drop policies by EXACT name to clear conflicts
-- Profiles
DROP POLICY IF EXISTS "Public profiles read access" ON profiles;
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Admins can update all profiles" ON profiles;
DROP POLICY IF EXISTS "Admins can delete all profiles" ON profiles;
DROP POLICY IF EXISTS "Allow read access for admin check" ON profiles;
DROP POLICY IF EXISTS "Admins read all" ON profiles;

-- Content
DROP POLICY IF EXISTS "Articles are viewable by everyone" ON content;
DROP POLICY IF EXISTS "Admins can insert content" ON content;
DROP POLICY IF EXISTS "Admins can update content" ON content;
DROP POLICY IF EXISTS "Admins can delete content" ON content;
DROP POLICY IF EXISTS "Public read access" ON content;

-- 3. Re-enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE content ENABLE ROW LEVEL SECURITY;

-- 4. Re-create Simplified Policies

-- PROFILES (Read-only public, User-write own)
CREATE POLICY "Public profiles read access" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- CONTENT (Read-only public, Admin-write all)
CREATE POLICY "Articles are viewable by everyone" ON content FOR SELECT USING (true);

CREATE POLICY "Admins can insert content" ON content FOR INSERT 
WITH CHECK (auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin'));

CREATE POLICY "Admins can update content" ON content FOR UPDATE
USING (auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin'));

CREATE POLICY "Admins can delete content" ON content FOR DELETE
USING (auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin'));

-- 5. Final check: Ensure Admin Role
UPDATE profiles SET role = 'admin' WHERE email = 'admin@maison.com';
