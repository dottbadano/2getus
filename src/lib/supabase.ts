import { createClient } from '@supabase/supabase-js';

// 1. DATABASE MEDICI (condiviso con 2getSIM, 2gether e 2getbook)
const mediciUrl =
  import.meta.env.VITE_SUPABASE_MEDICI_URL ||
  import.meta.env.VITE_SUPABASE_URL ||
  'https://teftbznvlvbgsfdjgvyv.supabase.co';

const mediciKey =
  import.meta.env.VITE_SUPABASE_MEDICI_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_y8OhYbk4rZ5INVxObf9k2Q_FT_1dURB';

export const supabaseMedici = createClient(mediciUrl, mediciKey);

// Alias di compatibilità
export const supabase = supabaseMedici;

// 2. DATABASE PERSONA / UTENTI (dedicato a 2getU & Stile di vita)
const utentiUrl =
  import.meta.env.VITE_SUPABASE_UTENTI_URL ||
  'https://istsqtbwlxbdqlctnwbq.supabase.co';

const utentiKey =
  import.meta.env.VITE_SUPABASE_UTENTI_ANON_KEY ||
  'sb_publishable_4ki2G5PssTcyMHiH0HgdoA_aycAXW2-';

export const supabaseUtenti = createClient(utentiUrl, utentiKey);
