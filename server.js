/**
 * Local Development Server
 * Mimics Vercel's behavior for testing locally
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;

// MIME types for static files
const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
};

// Import the API handler
const apiHandler = require('./api/submit.js');

/**
 * Serve static files
 */
function serveStaticFile(filePath, res) {
    const fullPath = path.join(__dirname, filePath);

    fs.readFile(fullPath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 Not Found');
            return;
        }

        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';

        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
}

/**
 * Parse request body
 */
function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch (e) {
                resolve(body);
            }
        });
        req.on('error', reject);
    });
}

/**
 * Main server handler
 */
const server = http.createServer(async (req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    console.log(`[${new Date().toISOString()}] ${req.method} ${pathname}`);

    // Handle API routes
    if (pathname.startsWith('/api/')) {
        try {
            // Parse body for POST requests
            if (req.method === 'POST') {
                req.body = await parseBody(req);
            }

            // Call the API handler
            await apiHandler(req, res);
        } catch (error) {
            console.error('API Error:', error);
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Internal server error' }));
        }
        return;
    }

    // Serve static files
    let filePath = pathname === '/' ? '/index.html' : pathname;
    serveStaticFile(filePath, res);
});

server.listen(PORT, () => {
    console.log('');
    console.log('🔒 Security Server Running');
    console.log('========================');
    console.log(`Local URL: http://localhost:${PORT}`);
    console.log('');
    console.log('Security Features Active:');
    console.log('  ✓ DevTools Detection');
    console.log('  ✓ Console Override');
    console.log('  ✓ Debugger Trap');
    console.log('  ✓ Server-Side Validation');
    console.log('  ✓ Rate Limiting');
    console.log('');
    console.log('Press Ctrl+C to stop');
    console.log('');
});
