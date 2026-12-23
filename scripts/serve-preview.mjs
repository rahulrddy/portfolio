import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = resolve('dist/portfolio/browser');
const port = Number(process.env.PORTFOLIO_PREVIEW_PORT || 4178);
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json', '.pdf': 'application/pdf' };
const server = createServer(async (req, res) => {
  let path;
  try { path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end(); return; }
  if (path === '/' || path === '/portfolio') { res.writeHead(301, { Location: '/portfolio/' }).end(); return; }
  if (!path.startsWith('/portfolio/')) { res.writeHead(404).end(); return; }
  let file = resolve(root, path.slice('/portfolio/'.length) || 'index.html');
  if (file !== root && !file.startsWith(root + sep)) { res.writeHead(404).end(); return; }
  try {
    const info = await stat(file);
    if (!info.isFile()) throw new Error('Not a file');
  } catch {
    if (extname(file)) { res.writeHead(404).end(); return; }
    file = resolve(root, 'index.html');
  }
  try {
    const contents = await readFile(file);
    const contentType = mime[extname(file)] ?? 'application/octet-stream';
    // Match the Nginx production compression for text responses.
    const gzip = /(?:^|,| )gzip(?:,|$|;)/.test(req.headers['accept-encoding'] || '') &&
      /^(?:text\/|application\/(?:javascript|json)|image\/svg\+xml)/.test(contentType);
    const body = gzip ? gzipSync(contents) : contents;
    res.writeHead(200, { 'Content-Type': contentType, 'Content-Length': body.length,
      Vary: 'Accept-Encoding', ...(gzip ? { 'Content-Encoding': 'gzip' } : {}) });
    res.end(body);
  } catch { res.writeHead(404).end(); }
});
server.listen(port, '127.0.0.1', () => console.log(`Portfolio preview: http://127.0.0.1:${port}/portfolio/`));
