// Supabase Edge Function „slp“ für die Projektübersicht
// Holt die Sicherungsübersicht eines per Link/QR-Code geteilten stromlaufplan.de-Projekts.
// stromlaufplan.de erlaubt keinen direkten Abruf aus fremden Web-Apps (CORS) – diese Funktion reicht
// die Anfrage nur weiter. Es wird nichts gespeichert. Ziel ist fest app.stromlaufplan.de (kein offener Proxy).
//
// Einrichten: Supabase-Dashboard → Edge Functions → „Deploy a new function“ → „Via Editor“
//             Name: slp  → diesen Text komplett einfügen → „Deploy function“.

const BASE = 'https://app.stromlaufplan.de/api/shared/';
const ORIGINS = ['https://rommel-88.github.io', 'http://localhost:8765'];

Deno.serve(async (req) => {
  const origin = req.headers.get('origin') || '';
  const cors = {
    'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0],
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin',
  };
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const json = (o: unknown, status = 200) =>
    new Response(JSON.stringify(o), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

  try {
    const { code, password, token } = await req.json();
    if (!/^[A-Za-z0-9_-]{16,100}$/.test(code || '')) return json({ error: 'Ungültiger Freigabe-Code' }, 400);

    let tok = typeof token === 'string' ? token : '';
    if (password) {
      const r = await fetch(BASE + code + '/authenticate', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }),
      });
      if (!r.ok) return json({ error: 'Passwort falsch', needPassword: true }, 401);
      tok = (await r.json()).token || '';
    }
    const h: Record<string, string> = tok ? { 'ShareCode-Authorization': 'ShareCode ' + tok } : {};
    const [fo, pi] = await Promise.all([
      fetch(BASE + code + '/fuse-overview', { headers: h }),
      fetch(BASE + code + '/project-info', { headers: h }),
    ]);
    if (fo.status === 401 || fo.status === 403) return json({ error: 'Passwort nötig', needPassword: true }, 401);
    if (!fo.ok) return json({ error: 'stromlaufplan.de antwortet mit HTTP ' + fo.status }, 502);
    return json({ token: tok, project: pi.ok ? await pi.json() : null, fuses: await fo.json() });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});
