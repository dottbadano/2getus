import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://teftbznvlvbgsfdjgvyv.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRlZnRiem52bHZiZ3NmZGpndnl2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUwMjM2NTYsImV4cCI6MjA5MDU5OTY1Nn0.3G3xK_iK5hS2yL8P7xP8Y8xZ8k8v8x8w8z8y8v8u8t8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
