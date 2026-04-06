/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://ojtnsvbofjfqabfdbigx.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_mKT_brk4n9UJVz8-F21bfA_KgtUZjSx';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
