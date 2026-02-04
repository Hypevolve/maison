
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Manually parse .env since we might not have dotenv installed
const envPath = path.resolve(__dirname, '../.env');
const envFile = fs.readFileSync(envPath, 'utf8');
const envVars = {};
envFile.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) {
        envVars[key.trim()] = value.trim();
    }
});

const supabaseUrl = envVars.VITE_SUPABASE_URL;
const supabaseAnonKey = envVars.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Missing Supabase credentials in .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkContent() {
    console.log('Checking connection to:', supabaseUrl);

    const { data, error } = await supabase
        .from('content')
        .select('*');

    if (error) {
        console.error('Error fetching content:', error);
    } else {
        console.log(`Found ${data.length} posts.`);
        data.forEach(post => {
            console.log(`- [${post.is_published ? 'Published' : 'Draft'}] ${post.title} (Slug: ${post.slug})`);
        });
    }
}

checkContent();
