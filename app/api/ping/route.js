export const runtime = 'nodejs';

// Wordt dagelijks aangeroepen (via Vercel Cron) om de Supabase-database
// actief te houden, zodat het gratis project niet in pauze gaat.
export async function GET() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return Response.json({ ok: false, error: 'not configured' }, { status: 500 });
  }
  try {
    const res = await fetch(url.replace(/\/$/, '') + '/rest/v1/leads?select=id&limit=1', {
      headers: { apikey: key, Authorization: 'Bearer ' + key },
    });
    return Response.json({ ok: res.ok, ping: 'done', ts: new Date().toISOString() });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
