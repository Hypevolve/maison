
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';

// Load env from parent dir
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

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
