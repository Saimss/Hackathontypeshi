import { supabase } from './lib/supabase';

async function test() {
  const { data, error } = await supabase.from('articles').select('*').limit(1);

  if (error) {
    console.error('Connection failed:', error.message);
  } else {
    console.log('Supabase connected! Sample data:', data);
  }
}

test();