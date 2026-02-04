-- MASTER FIX SCRIPT
-- 1. Resets RLS Policies to fix "Connection Timeout" / Infinite Recursion
-- 2. Adds SEO Columns for the new Editor

-- ==========================================
-- PART 1: RLS PERMISSIONS (Fixes Blog Loading)
-- ==========================================

-- PROFILES
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public profiles read access" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Admins can update all profiles" ON profiles;

-- Allow public read access (Required for logic checks)
CREATE POLICY "Public profiles read access" ON profiles FOR SELECT USING (true);

-- Allow users to manage their own profile
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);


-- CONTENT (Blog Posts)
ALTER TABLE content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Example: Articles are viewable by everyone" ON content;
DROP POLICY IF EXISTS "Admins can insert content" ON content;
DROP POLICY IF EXISTS "Admins can update content" ON content;
DROP POLICY IF EXISTS "Admins can delete content" ON content;
DROP POLICY IF EXISTS "Articles are viewable by everyone" ON content;

-- 1. READ: Public read access for all content
CREATE POLICY "Articles are viewable by everyone" ON content FOR SELECT USING (true);

-- 2. WRITE: Only admins can Insert/Update/Delete
-- Simplified non-recursive check
CREATE POLICY "Admins can insert content" ON content FOR INSERT 
WITH CHECK ( auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin') );

CREATE POLICY "Admins can update content" ON content FOR UPDATE
USING ( auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin') );

CREATE POLICY "Admins can delete content" ON content FOR DELETE
USING ( auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin') );


-- ==========================================
-- PART 2: SEO FIELDS (Fixes Save Error)
-- ==========================================

ALTER TABLE content 
ADD COLUMN IF NOT EXISTS meta_title TEXT,
ADD COLUMN IF NOT EXISTS meta_description TEXT,
ADD COLUMN IF NOT EXISTS keywords TEXT;

-- Note: slug column should already exist from initial setup
-- If not, uncomment the line below:
-- ADD COLUMN IF NOT EXISTS slug TEXT;


-- ==========================================
-- PART 3: ADMIN ROLE CONFIRMATION
-- ==========================================
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'admin@maison.com';
