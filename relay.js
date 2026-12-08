addEventListener('fetch', event => event.respondWith(handle(event.request)));
const ALLOW = 'https://fayon14.github.io';
const CORS = {
  'access-control-allow-origin': ALLOW,
  'access-control-allow-methods': 'POST, OPTIONS',
  'access-control-allow-headers': 'Content-Type, Authorization, Accept, mcp-session-id',
  'access-control-max-age': '86400'
};
async function handle(req) {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  const origin = req.headers.get('origin') || '';
  if (origin && origin !== ALLOW && origin !== 'null') {
    return new Response(JSON.stringify({ error: 'bad origin' }), { status: 403, headers: Object.assign({ 'content-type': 'application/json' }, CORS) });
  }
  const bodyText = await req.text();
  const fwd = {
    'Content-Type': 'application/json',
    'Accept': req.headers.get('accept') || 'application/json',
    'Authorization': req.headers.get('authorization') || ''
  };
  const sid = req.headers.get('mcp-session-id');
  if (sid) fwd['mcp-session-id'] = sid;
  let r = null;
  for (let a = 0; a < 2; a++) {
    r = await fetch('https://mcp.api.wajo.ai/fo', { method: 'POST', headers: fwd, body: bodyText });
    if ((r.status === 429 || r.status >= 500) && a === 0) {
      await new Promise(res => setTimeout(res, 400));
      continue;
    }
    break;
  }
  const h = new Headers();
  h.set('content-type', r.headers.get('content-type') || 'application/json');
  const osid = r.headers.get('mcp-session-id');
  if (osid) h.set('mcp-session-id', osid);
  for (const k in CORS) h.set(k, CORS[k]);
  return new Response(r.body, { status: r.status, headers: h });
}
