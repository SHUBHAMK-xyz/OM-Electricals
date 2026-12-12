/* Om Electricals catalogue — connection settings.
   Paste the two values from Supabase → Project Settings → API (or "Connect").
   Both are meant to be public: they only allow what the database rules allow
   (anyone can READ the catalogue; only your login can change it). */
window.OM_CONFIG = {
  url: 'PASTE_PROJECT_URL_HERE',      // looks like https://abcdefgh.supabase.co
  key: 'PASTE_PUBLISHABLE_KEY_HERE'   // the "publishable" or "anon public" key — never the secret / service_role key
};
