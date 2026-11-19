// Verbindung zur Supabase-Datenbank (Projekt "Auftragsabwicklung").
// Werte aus Supabase: Project Settings → Data API (URL) und API Keys → Legacy → anon public.
// Der anon-Key darf öffentlich sein; geschützt wird über Login + Zugriffsregeln (RLS).
// NIEMALS den service_role-Key hier eintragen.
window.PU_CONFIG = {
  supabaseUrl: "https://kdifiqetkrjvnfjsadgh.supabase.co",
  supabaseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtkaWZpcWV0a3Jqdm5manNhZGdoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUxMTI0ODUsImV4cCI6MjExMDY4ODQ4NX0.C3N3AC586nXN9TI5hPdXJshb8SjG7UzNs7M94TquS48"
};
