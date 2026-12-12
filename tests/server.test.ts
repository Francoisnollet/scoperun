import { describe, it, expect, afterAll } from 'vitest';
import { request } from 'node:http';
import { createServer as netServer } from 'node:net';
import { resolve } from 'node:path';
import { createSpecServer } from '../dist/server/server.js';
import { isAllowedHost } from '../dist/server/host.js';

function port(): Promise<number> {
  return new Promise((res) => {
    const s = netServer().listen(0, '127.0.0.1', () => {
      const p = (s.address() as { port: number }).port;
      s.close(() => res(p));
    });
  });
}
function get(p: number, path: string, host: string, method = 'GET'): Promise<{ status: number; body: string; csp?: string }> {
  return new Promise((res, rej) => {
    const req = request({ host: '127.0.0.1', port: p, path, method, headers: { host } }, (r) => {
      let body = '';
      r.on('data', (c) => (body += c));
      r.on('end', () => res({ status: r.statusCode!, body, csp: r.headers['content-security-policy'] as string }));
    });
    req.on('error', rej);
    req.end();
  });
}

describe('garde Host (DNS rebinding)', () => {
  it('accepte seulement 127.0.0.1 et localhost sur le bon port', () => {
    expect(isAllowedHost('127.0.0.1:4000', 4000)).toBe(true);
    expect(isAllowedHost('localhost:4000', 4000)).toBe(true);
    expect(isAllowedHost('evil.com:4000', 4000)).toBe(false);
    expect(isAllowedHost('127.0.0.1:4001', 4000)).toBe(false);
    expect(isAllowedHost(undefined, 4000)).toBe(false);
  });
});

describe('serveur local', async () => {
  const p = await port();
  let stopped = false;
  const server = createSpecServer({
    file: resolve('fixtures/specs/1-site-vitrine-fr.md'), port: p, lang: 'fr', byeMs: 200, onStop: () => { stopped = true; },
  });
  await new Promise<void>((r) => server.listen(p, '127.0.0.1', () => r()));
  afterAll(() => { server.close(); });

  it('sert la page avec une politique de sécurité stricte', async () => {
    const r = await get(p, '/', `127.0.0.1:${p}`);
    expect(r.status).toBe(200);
    expect(r.body).toContain('Le site de l');
    expect(r.csp).toContain("default-src 'none'");
  });
  it('refuse un Host étranger', async () => {
    const r = await get(p, '/', `attacker.example:${p}`);
    expect(r.status).toBe(403);
    expect(r.body).not.toContain('Atelier');
  });
  it('sert la police embarquée', async () => {
    expect((await get(p, '/fonts/700.woff2', `localhost:${p}`)).status).toBe(200);
    expect((await get(p, '/fonts/../../package.json', `localhost:${p}`)).status).toBe(404);
  });
  it('s\'arrête après la fermeture de l\'onglet', async () => {
    await get(p, '/bye', `127.0.0.1:${p}`, 'POST');
    await new Promise((r) => setTimeout(r, 400));
    expect(stopped).toBe(true);
  });
});
