-- FIX ADMIN PROFILE (Dynamic)
-- Run this script to ensure your current login email (admin@maison.com) has a profile and is an admin.

-- 1. Create a profile for the user if it doesn't exist
INSERT INTO profiles (id, email, role)
SELECT id, email, 'admin'
FROM auth.users
WHERE email = 'admin@maison.com'
ON CONFLICT (id) DO UPDATE
SET role = 'admin';

-- 2. Verify settings (Optional select to confirm)
SELECT * FROM profiles WHERE email = 'admin@maison.com';
