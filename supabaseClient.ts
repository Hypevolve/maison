import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

console.log("Supabase Config Debug:");
console.log("URL:", supabaseUrl);
// Only log first few chars of key for security
console.log("Key:", supabaseAnonKey ? `${supabaseAnonKey.slice(0, 5)}...` : "MISSING");

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase URL or Anon Key");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
