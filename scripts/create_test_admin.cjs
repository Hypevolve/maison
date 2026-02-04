
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Manually parse .env to avoid dotenv dependency issues
const envPath = path.resolve(__dirname, '../.env');
const envConfig = {};

if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    envContent.split('\n').forEach(line => {
        const match = line.match(/^([^=]+)=(.*)$/);
        if (match) {
            const key = match[1].trim();
            const value = match[2].trim().replace(/^['"]|['"]$/g, ''); // Remove quotes
            envConfig[key] = value;
        }
    });
}

const supabaseUrl = envConfig.VITE_SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = envConfig.VITE_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Missing Supabase URL or Key in .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const TEST_EMAIL = 'admin@maison.com';
const TEST_PASSWORD = 'password123';

async function createAdmin() {
    console.log(`Attempting to create user: ${TEST_EMAIL}...`);

    const { data, error } = await supabase.auth.signUp({
        email: TEST_EMAIL,
        password: TEST_PASSWORD,
    });

    if (error) {
        if (error.message.includes('already registered') || error.status === 400) {
            // 400 often means "User already registered" in Supabase
            console.log('User already exists! You can try logging in.');
        } else {
            console.error('Error creating user:', error.message);
        }
        // Even if error, we print the SQL instructions as the user might exist pending verification
    } else {
        console.log('User created successfully via API!');
        if (data && data.user) {
            console.log('User ID:', data.user.id);
        }

        if (data && !data.session) {
            console.log('IMPORTANT: Confirmation email sent (or check InBucket if local). You must confirm the email.');
        } else {
            console.log('Session active immediately.');
        }
    }

    console.log('\n--- REQUIRED NEXT STEP ---');
    console.log('Since you are using a hosted Supabase project, you must manually promote this user to admin using SQL.');
    console.log('Copy and run the following in your Supabase Dashboard > SQL Editor:');
    console.log(`
UPDATE public.profiles 
SET role = 'admin' 
WHERE email = '${TEST_EMAIL}';
  `);
}

createAdmin();
