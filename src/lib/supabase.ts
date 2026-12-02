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
// Appena crei il secondo progetto Supabase per 2getU, inserisci qui (o su Vercel) il suo URL e la sua chiave
const utentiUrl =
  import.meta.env.VITE_SUPABASE_UTENTI_URL || mediciUrl;

const utentiKey =
  import.meta.env.VITE_SUPABASE_UTENTI_ANON_KEY || mediciKey;

export const supabaseUtenti = createClient(utentiUrl, utentiKey);
