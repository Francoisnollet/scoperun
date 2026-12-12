import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createServer, connect } from 'node:net';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { openBrowser } from '../server/open.js';
import { createSpecServer } from '../server/server.js';
import { parseSpec } from '../spec/parse.js';
import type { Lang } from './lang.js';

const MSG = {
  fr: {
    missing: (f: string) => `Pas de spec ici (${f} introuvable).\nLance d'abord l'entretien : dans Claude Code, tape « lance npx scoperun ».`,
    open: (u: string) => `Ta spec est ouverte dans le navigateur : ${u}\n(Si rien ne s'ouvre, copie cette adresse dans ton navigateur.)`,
    fail: 'La page n\'a pas pu démarrer. Réessaie : npx scoperun show',
  },
  en: {
    missing: (f: string) => `No spec here (${f} not found).\nStart with the interview: in Claude Code, type "run npx scoperun".`,
    open: (u: string) => `Your spec is open in the browser: ${u}\n(If nothing opens, paste this address into your browser.)`,
    fail: 'The page could not start. Try again: npx scoperun show',
  },
};

function freePort(): Promise<number> {
  return new Promise((res, rej) => {
    const s = createServer();
    s.once('error', rej);
    s.listen(0, '127.0.0.1', () => {
      const addr = s.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      s.close(() => res(port));
    });
  });
}

function waitForPort(port: number, timeoutMs = 5000): Promise<boolean> {
  const start = Date.now();
  return new Promise((res) => {
    const tryOnce = () => {
      const sock = connect(port, '127.0.0.1');
      sock.once('connect', () => { sock.destroy(); res(true); });
      sock.once('error', () => {
        sock.destroy();
        if (Date.now() - start > timeoutMs) res(false);
        else setTimeout(tryOnce, 100);
      });
    };
    tryOnce();
  });
}

/**
 * `scoperun show`: start the page server as a detached background process and return at once,
 * so Claude Code's command does not hang while the page stays open.
 */
export async function show(fileArg: string | undefined, sysLang: Lang): Promise<number> {
  const file = resolve(fileArg || 'SCOPE.md');
  if (!existsSync(file)) {
    console.log(MSG[sysLang].missing(fileArg || 'SCOPE.md'));
    return 1;
  }
  const lang = parseSpec(readFileSync(file, 'utf8'), sysLang).meta.langue;
  const port = await freePort();
  const bin = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'bin', 'scoperun.js');
  const child = spawn(process.execPath, [bin, '__serve', '--spec', file, '--port', String(port), '--lang', lang], {
    detached: true,
    stdio: 'ignore',
    windowsHide: true,
  });
  child.unref();
  const ok = await waitForPort(port);
  if (!ok) {
    console.log(MSG[lang].fail);
    return 1;
  }
  const url = `http://127.0.0.1:${port}/`;
  openBrowser(url);
  console.log(MSG[lang].open(url));
  return 0;
}

/** Internal: the background server process. */
export function serve(file: string, port: number, lang: Lang): void {
  const server = createSpecServer({ file, port, lang, onStop: () => process.exit(0) });
  server.listen(port, '127.0.0.1');
}
