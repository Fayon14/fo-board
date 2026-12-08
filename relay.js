addEventListener('fetch', event => event.respondWith(handle(event.request)));

const ALLOW = 'https://fayon14.github.io';
const CORS = {
  'Access-Control-Allow-Origin': ALLOW,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, content-type, accept, mcp-session-id, mcp-protocol-version',
  'Access-Control-Expose-Headers': 'mcp-session-id',
  'Access-Control-Max-Age': '86400'
};

async function handle(req) {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (req.method !== 'POST') return new Response('POST only', { status: 405, headers: CORS });
  const auth = req.headers.get('authorization');
  if (!auth) return new Response(JSON.stringify({ error: 'missing api key' }), { status: 401, headers: Object.assign({ 'content-type': 'application/json' }, CORS) });
  const h = {
    'authorization': auth,
    'content-type': req.headers.get('content-type') || 'application/json',
    'accept': req.headers.get('accept') || 'application/json, text/event-stream'
  };
  const sid = req.headers.get('mcp-session-id');
  if (sid) h['mcp-session-id'] = sid;
  const up = await fetch('https://mcp.api.wajo.ai/fo', { method: 'POST', headers: h, body: await req.text() });
  const out = new Headers();
  for (const [k, v] of up.headers) {
    const lk = k.toLowerCase();
    if (lk.indexOf('access-control-allow') !== 0 && lk !== 'access-control-expose-headers') out.set(k, v);
  }
  for (const k in CORS) out.set(k, CORS[k]);
  return new Response(up.body, { status: up.status, headers: out });
}
