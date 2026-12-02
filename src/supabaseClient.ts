import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://teftbznvlvbgsfdjgvyv.supabase.co';

const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_y8OhYbk4rZ5INVxObf9k2Q_FT_1dURB';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
