/**
 * Zero-dependency local development server for testing the Vercel Serverless Function
 * and static browser UI.
 *
 * Usage:
 *   node dev.js
 *   npm run dev
 */

import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import handler from './api/card.js';

process.env.NODE_ENV = process.env.NODE_ENV || 'development';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = parseInt(process.env.PORT || '3000', 10);
const HOST = process.env.HOST || '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.gif': 'image/gif'
};

const server = http.createServer(async (req, res) => {
  const protocol = req.headers['x-forwarded-proto'] || 'http';
  const parsedUrl = new URL(req.url, `${protocol}://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;

  // Route: /api/card or /api
  if (pathname === '/api/card' || pathname === '/api') {
    return handler(req, res);
  }

  const filePath = pathname === '/' ? '/index.html' : pathname;

  // Always serve /src/... directly from source during local dev; otherwise serve public/ first
  let fullPath = pathname.startsWith('/src/')
    ? path.join(__dirname, filePath)
    : path.join(__dirname, 'public', filePath);
  if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
    fullPath = path.join(__dirname, filePath);
  }

  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isDirectory()) {
    const tryIndex = path.join(fullPath, 'index.html');
    if (fs.existsSync(tryIndex)) {
      fullPath = tryIndex;
    }
  }

  // Security: Prevent directory traversal
  const resolved = path.resolve(fullPath);
  if (!resolved.startsWith(__dirname)) {
    res.statusCode = 403;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Forbidden');
    return;
  }

  if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
    const ext = path.extname(resolved).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.statusCode = 200;
    res.setHeader('Content-Type', contentType);
    fs.createReadStream(resolved).pipe(res);
  } else {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Not Found');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`> Local Dev Server running at: http://${HOST}:${PORT}`);
  console.log(`> Studio UI:      http://${HOST}:${PORT}/`);
  console.log(`> API Endpoint:   http://${HOST}:${PORT}/api/card`);
});
