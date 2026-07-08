/* ============================================================
   SITE CONFIG — edit these values, then every page updates
   ============================================================ */
const SITE_CONFIG = {
  // Get these from Supabase → Project Settings → API
  SUPABASE_URL: "YOUR_SUPABASE_PROJECT_URL",
  SUPABASE_ANON_KEY: "YOUR_SUPABASE_ANON_KEY",

  // WhatsApp number in international format, no + or spaces (e.g. 2547XXXXXXXX)
  WHATSAPP_NUMBER: "2547XXXXXXXX",
  WHATSAPP_MESSAGE: "Hello, I would like to book a visit to Sameer Cattle Breeders.",

  PHONE_DISPLAY: "+254 7XX XXX XXX",
  EMAIL: "info@sameercattlebreeders.co.ke",
  ADDRESS: "Sameer Cattle Breeders, Thika Road, Thika, Kiambu County, Kenya",
  MAP_QUERY: "Thika, Kiambu, Kenya",

  // Simple client-side gate for the gallery upload panel.
  // This is NOT real security — anyone can read this file.
  // For production, replace with Supabase Auth (see README).
  ADMIN_PASSCODE: "changeme123",
};

function waLink(customMessage) {
  const msg = encodeURIComponent(customMessage || SITE_CONFIG.WHATSAPP_MESSAGE);
  return `https://wa.me/${SITE_CONFIG.WHATSAPP_NUMBER}?text=${msg}`;
}
