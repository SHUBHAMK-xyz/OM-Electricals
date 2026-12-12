/* Om Electricals catalogue — connection settings.
   Paste the two values from Supabase → Project Settings → API (or "Connect").
   Both are meant to be public: they only allow what the database rules allow
   (anyone can READ the catalogue; only your login can change it). */
window.OM_CONFIG = {
  url: 'HTTPS://ybklvgplnwlekllnqvmi.supabase.co',      // looks like https://abcdefgh.supabase.co
  key: 'sb_publishable_vV1O7nhkVy61f2a59R3Kxw_n92GUQDM'   // the "publishable" or "anon public" key — never the secret / service_role key
};
