import { supabase } from '../src/db/supabase.js';

const { data, error } = await supabase.from('areas').select('slug').order('sort_order');

if (error) {
  console.error('FAILED:', error.message);
  process.exit(1);
}
console.log('Connected. Areas:', data.map((a) => a.slug));
process.exit(0);