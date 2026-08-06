const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
require('dotenv').config(); // Fallback default search

const { createClient } = require('@supabase/supabase-js');

const getSupabaseClient = () => {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.warn('[Supabase] Missing SUPABASE_URL or SUPABASE_ANON_KEY/SUPABASE_SERVICE_ROLE_KEY in environment variables.');
    return null;
  }

  return createClient(supabaseUrl, supabaseKey);
};

const supabase = getSupabaseClient();

module.exports = {
  supabase,
  getSupabaseClient,
};
