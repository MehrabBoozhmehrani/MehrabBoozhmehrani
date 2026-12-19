// بدون هیچ وابستگی: فقط Node. اجرا: npm run dev
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const PUB = path.join(__dirname, 'public'), FILE = path.join(PUB, 'content.json');
const USER = 'Admin', PASS = 'Mazda2933', tokens = new Set();
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.pdf': 'application/pdf' };
const send = (res, code, body, type = 'application/json') => {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
};
const readBody = req => new Promise((ok, no) => { let d = ''; req.on('data', c => { d += c; if (d.length > 2e6) { req.destroy(); no(); } }); req.on('end', () => ok(d)); });

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    if (url.pathname === '/api/login' && req.method === 'POST') {
      const b = JSON.parse((await readBody(req)) || '{}');
      if (b.user === USER && b.pass === PASS) { const t = crypto.randomBytes(24).toString('hex'); tokens.add(t); return send(res, 200, { token: t }); }
      return send(res, 401, { error: 'bad credentials' });
    }
    if (url.pathname === '/api/content' && req.method === 'PUT') {
      if (!tokens.has((req.headers.authorization || '').replace('Bearer ', ''))) return send(res, 401, { error: 'auth' });
      const b = await readBody(req); JSON.parse(b); fs.writeFileSync(FILE, b); return send(res, 200, { ok: true });
    }
    let p = decodeURIComponent(url.pathname);
    if (p === '/') p = '/index.html'; if (p === '/admin') p = '/admin.html';
    const f = path.join(PUB, p);
    if (!f.startsWith(PUB)) return send(res, 403, 'Forbidden', 'text/plain');
    fs.readFile(f, (e, d) => e ? send(res, 404, 'Not found', 'text/plain') : send(res, 200, d, MIME[path.extname(f)] || 'application/octet-stream'));
  } catch (e) { send(res, 400, { error: String(e) }); }
}).listen(process.env.PORT || 3000, () => console.log('→ http://localhost:' + (process.env.PORT || 3000) + '   (admin: /admin)'));
