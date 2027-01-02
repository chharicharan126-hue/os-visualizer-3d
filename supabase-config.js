/* Public Supabase configuration.
   Never put a service-role or secret key in this browser file. */

window.SUPABASE_URL = 'https://rupnboseyjivrowkhpmd.supabase.co';

window.SUPABASE_ANON_KEY = 'sb_publishable_dLP0n3Onegfa-W09qhBkIw_1Rh0EXS9';

window.osSupabase = (
  window.SUPABASE_URL.indexOf('YOUR-PROJECT') === -1 &&
  window.SUPABASE_ANON_KEY.indexOf('YOUR-PUBLIC') === -1 &&
  window.supabase
)
  ? window.supabase.createClient(
      window.SUPABASE_URL,
      window.SUPABASE_ANON_KEY
    )
  : null;
