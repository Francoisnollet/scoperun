import { describe, it, expect } from 'vitest';
import { mkdtempSync, copyFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { exportPage } from '../dist/cli/export.js';
import { parseArgs } from '../dist/cli/index.js';

describe('export (claude.ai et page en fichier)', () => {
  it.each([['1-site-vitrine-fr.md', 'fr'], ['3-outil-perso-en.md', 'en']])('%s : scope.html autonome + message de fin', (name, lang) => {
    const dir = mkdtempSync(join(tmpdir(), 'scoperun-'));
    const spec = join(dir, 'SCOPE.md');
    copyFileSync(`fixtures/specs/${name}`, spec);
    const r = exportPage(spec, 'fr');
    expect(r.code).toBe(0);
    const html = readFileSync(join(dir, 'scope.html'), 'utf8');
    expect(html).toContain('data:font/woff2;base64,');
    expect(html).not.toContain('url("/fonts/');
    expect(html).toContain(lang === 'fr' ? 'Pas encore Claude Code ?' : 'No Claude Code yet?');
    expect(html).toContain('nodejs.org');
    expect(r.out).toContain('claude.ai/install.ps1');
    expect(r.out).toContain('Node.js');
    expect(r.out).toContain(lang === 'fr' ? 'lance npx startrun' : 'run npx startrun');
    expect(r.out).not.toContain('/clear');
  });
  it('sans spec : message clair', () => {
    const r = exportPage(join(mkdtempSync(join(tmpdir(), 'scoperun-')), 'SCOPE.md'), 'fr');
    expect(r.code).toBe(1);
    expect(existsSync('scope.html')).toBe(false);
  });
  it('arguments', () => {
    expect(parseArgs(['export', 'mosho/SCOPE.md'])).toMatchObject({ command: 'export', file: 'mosho/SCOPE.md' });
  });
});
