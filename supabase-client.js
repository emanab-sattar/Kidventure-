// Single shared Supabase client for Kidventure (publishable key is safe in browser with RLS)
var SUPABASE_URL = 'https://mejwruamslcvlqlphuhb.supabase.co';
var SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_vCWQ__JvmbL5_wc2SzLvqQ_jGOSsr1K';
var KIDVENTURE_API_BASE =
  (window.location.protocol === 'http:' || window.location.protocol === 'https:')
    ? window.location.origin
    : 'https://kidventure-three.vercel.app';

var supabaseClient = null;
if (window.supabase && typeof window.supabase.createClient === 'function') {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });
}

// Builds a safe redirect URL that works both on Vercel and local dev
function getKidventureRedirectUrl(pageFile) {
  var cleanFile = String(pageFile || 'login.html').replace(/^\/+/, '');
  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    var path = window.location.pathname;
    var folder = path.substring(0, path.lastIndexOf('/') + 1);
    return window.location.origin + folder + cleanFile;
  }
  return KIDVENTURE_API_BASE + '/' + cleanFile;
}
