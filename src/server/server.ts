import { createServer, type Server } from 'node:http';
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { isAllowedHost } from './host.js';
import { asset } from '../paths.js';
import { renderPage } from '../spec/render.js';
import type { Lang } from '../cli/lang.js';

const FONT_WEIGHTS = new Set(['400', '500', '700', 'mono700']);

// Fonts ship inside the package (OFL licence files alongside): no dependency, no network.
function fontPath(weight: string): string {
  return asset('page', 'fonts', weight === 'mono700' ? 'space-mono-700.woff2' : `space-grotesk-${weight}.woff2`);
}

export interface ServeOptions {
  file: string;
  port: number;
  lang: Lang;
  /** ms without any request before stopping (tab closed or forgotten). */
  idleMs?: number;
  /** ms to wait after the tab says goodbye (a reload cancels it). */
  byeMs?: number;
  onStop?: () => void;
}

export function createSpecServer(opts: ServeOptions): Server {
  const idleMs = opts.idleMs ?? 3 * 60_000;
  const byeMs = opts.byeMs ?? 5_000;
  let idleTimer: NodeJS.Timeout | undefined;
  let byeTimer: NodeJS.Timeout | undefined;

  const server = createServer((req, res) => {
    // Every allowed request proves the page is still there.
    if (!isAllowedHost(req.headers.host, opts.port)) {
      res.writeHead(403, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }
    touch();
    const url = new URL(req.url || '/', `http://127.0.0.1:${opts.port}`);
    const headers = {
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'no-referrer',
    };

    if (req.method === 'GET' && url.pathname === '/') {
      let html: string;
      try {
        // Read on every load: a reload shows the latest SCOPE.md.
        html = renderPage(readFileSync(opts.file, 'utf8'), { fileName: basename(opts.file), fallbackLang: opts.lang });
      } catch (err) {
        res.writeHead(500, { ...headers, 'content-type': 'text/plain; charset=utf-8' });
        res.end(`scoperun: ${(err as Error).message}`);
        return;
      }
      res.writeHead(200, {
        ...headers,
        'content-type': 'text/html; charset=utf-8',
        'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; font-src 'self'; connect-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'",
      });
      res.end(html);
      return;
    }
    const font = url.pathname.match(/^\/fonts\/((?:mono)?\d{3})\.woff2$/);
    if (req.method === 'GET' && font && FONT_WEIGHTS.has(font[1])) {
      res.writeHead(200, { 'content-type': 'font/woff2', 'cache-control': 'max-age=3600' });
      res.end(readFileSync(fontPath(font[1])));
      return;
    }
    if (url.pathname === '/ping') {
      res.writeHead(204, headers);
      res.end();
      return;
    }
    if (req.method === 'POST' && url.pathname === '/bye') {
      res.writeHead(204, headers);
      res.end();
      clearTimeout(byeTimer);
      byeTimer = setTimeout(stop, byeMs);
      return;
    }
    res.writeHead(404, { ...headers, 'content-type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  });

  function touch() {
    clearTimeout(byeTimer);
    clearTimeout(idleTimer);
    idleTimer = setTimeout(stop, idleMs);
  }
  function stop() {
    clearTimeout(byeTimer);
    clearTimeout(idleTimer);
    server.close();
    server.closeAllConnections?.();
    opts.onStop?.();
  }
  server.on('listening', touch);
  return server;
}
