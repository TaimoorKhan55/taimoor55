const { createClient } = require('@supabase/supabase-js');
const crypto = require('crypto');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.SUPABASE_KEY;

function envSummary() {
  return {
    hasSupabaseUrl: Boolean(SUPABASE_URL),
    hasSupabaseKey: Boolean(SUPABASE_KEY),
    // Avoid logging secrets; show only presence/length
    supabaseUrlLength: SUPABASE_URL ? String(SUPABASE_URL).length : 0,
    supabaseKeyLength: SUPABASE_KEY ? String(SUPABASE_KEY).length : 0,
  };
}

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.warn('Supabase env not available at startup:', envSummary());
}

const supabase =
  SUPABASE_URL && SUPABASE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: false },
      })
    : null;

async function testDb() {
  if (!supabase) {
    throw new Error(
      'Supabase client not initialized: missing SUPABASE_URL/SUPABASE_KEY in environment',
    );
  }

  // simple query: fetch current time from DB
  const { data, error } = await supabase.rpc('now');
  if (error) {
    // fallback: simple select from pg_catalog
    const q = await supabase
      .from('pg_catalog.pg_tables')
      .select('tablename')
      .limit(1);
    if (q.error) throw q.error;
    return { tables_sample: q.data };
  }
  return { now: data };
}

function hashSecret(secret, electionId) {
  return crypto.createHash('sha256').update(secret + electionId).digest('hex');
}

module.exports = { supabase, testDb, hashSecret };

