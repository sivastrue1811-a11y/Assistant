import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // In a real app we might want to throw an error, but for development/demo
  // we can log a warning.
  console.warn('Missing Supabase environment variables. Features requiring backend will not work.');
}
export const supabase = createClient(
  supabaseUrl || 'https://revebtouiqieixclbpma.supabase.co',
  supabaseAnonKey || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJldmVidG91aXFpZWl4Y2xicG1hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkyMzAwMjEsImV4cCI6MjA4NDgwNjAyMX0.-2GnNiC1TKoelocPlag_NXvS_ZrdYa4wBPJeshlEgIk'
);
