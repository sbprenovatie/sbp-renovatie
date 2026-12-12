export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

// Dagelijks aangeroepen (via cron-job.org) om de Supabase-database actief te
// houden. force-dynamic + no-store zorgen dat elke call ECHT de database raakt
// en niet uit cache wordt geserveerd.
export async function GET() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return Response.json({ ok: false, error: 'not configured' }, { status: 500 });
  }
  try {
    const res = await fetch(url.replace(/\/$/, '') + '/rest/v1/leads?select=id&limit=1', {
      headers: { apikey: key, Authorization: 'Bearer ' + key },
      cache: 'no-store',
    });
    return new Response(
      JSON.stringify({ ok: res.ok, ping: 'done', ts: new Date().toISOString() }),
      { status: 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (e) {
    return new Response(
      JSON.stringify({ ok: false, error: String(e) }),
      { status: 500, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } }
    );
  }
}
