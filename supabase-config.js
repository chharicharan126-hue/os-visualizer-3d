/* Public Supabase configuration.
   1. Create a Supabase project.
   2. Paste the Project URL and the PUBLIC anon/publishable key below.
   3. Never put a service-role/secret key in this browser file. */
window.SUPABASE_URL = 'https://YOUR-PROJECT.supabase.co';
window.SUPABASE_ANON_KEY = 'YOUR-PUBLIC-ANON-KEY';
window.osSupabase = (window.SUPABASE_URL.indexOf('YOUR-PROJECT') === -1 && window.SUPABASE_ANON_KEY.indexOf('YOUR-PUBLIC') === -1 && window.supabase)
  ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY)
  : null;
