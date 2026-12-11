
const SUPABASE_URL =
  "https://ahztgssudstouoeoojqq.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_rcoPagfw1iAlvaxr4bzrWw_-nc1JFM3";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = supabaseClient;
