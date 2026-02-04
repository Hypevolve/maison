
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

// Load env vars
dotenv.config({ path: resolve(dirname(fileURLToPath(import.meta.url)), '../.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Missing Supabase URL or Key in .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const TEST_EMAIL = 'admin@maison.com';
const TEST_PASSWORD = 'password123'; // Simple password for test

async function createAdmin() {
    console.log(`Attempting to create user: ${TEST_EMAIL}...`);

    const { data, error } = await supabase.auth.signUp({
        email: TEST_EMAIL,
        password: TEST_PASSWORD,
    });

    if (error) {
        console.error('Error creating user:', error.message);
        if (error.message.includes('already registered')) {
            console.log('User already exists! You can try logging in.');
        }
        return;
    }

    console.log('User created successfully!');
    console.log('User ID:', data.user?.id);
    console.log('Email:', TEST_EMAIL);
    console.log('Password:', TEST_PASSWORD);

    if (data.session) {
        console.log('Session active immediately (Email confirmation likely disabled).');
    } else {
        console.log('IMPORTANT: Confirmation email sent. Please verify the email or manually confirm the user in Supabase Dashboard > Authentication.');
    }

    console.log('\n--- NEXT STEPS ---');
    console.log('To make this user an ADMIN, run the following SQL in your Supabase SQL Editor:');
    console.log(`
UPDATE public.profiles 
SET role = 'admin' 
WHERE email = '${TEST_EMAIL}';
  `);
}

createAdmin();
