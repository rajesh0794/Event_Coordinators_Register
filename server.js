const http = require('http');
const fs = require('fs');
const path = require('path');
const submit = require('./api/submit');

const publicDir = path.join(__dirname, 'public');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.png': 'image/png' };

http.createServer(async (req, res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (pathname === '/api/submit') {
        try {
            if (req.method === 'POST') {
                let body = '';
                for await (const chunk of req) body += chunk;
                try { req.body = JSON.parse(body); } catch { req.body = body; }
            }
            await submit(req, res);
        } catch {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Internal server error' }));
        }
        return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.writeHead(405); res.end(); return;
    }
    let decoded;
    try { decoded = decodeURIComponent(pathname); } catch { res.writeHead(400); res.end(); return; }
    const relative = decoded === '/' ? 'index.html' : decoded.replace(/^\/+/, '');
    if (relative.split(/[\\/]/).some(part => part.startsWith('.'))) {
        res.writeHead(404); res.end('Not Found'); return;
    }
    const target = path.resolve(publicDir, relative);
    if (!target.startsWith(publicDir + path.sep)) { res.writeHead(404); res.end(); return; }
    fs.readFile(target, (error, data) => {
        if (error) { res.writeHead(404); res.end('Not Found'); return; }
        res.writeHead(200, { 'Content-Type': types[path.extname(target).toLowerCase()] || 'application/octet-stream' });
        res.end(req.method === 'HEAD' ? undefined : data);
    });
}).listen(process.env.PORT || 3000, () => console.log(`Eventlead running on port ${process.env.PORT || 3000}`));
