import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  author: string;
  image_url: string;
  category: string;
  published_at: string;
  created_at: string;
}

export default supabase;