import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parseArgs, runText } from '../dist/cli/index.js';
import { detectLang } from '../dist/cli/lang.js';
import { buildGuideOutput, readGuide, invokeCommand } from '../dist/cli/guide.js';

function run(argv: string[], isTTY: boolean, env: NodeJS.ProcessEnv = { LANG: 'fr_BE.UTF-8' }) {
  let out = '';
  const code = runText(parseArgs(argv), { isTTY, write: (s) => { out += s; }, env });
  return { code, out };
}

describe('sortie selon le terminal', () => {
  it('sans TTY (lancé par Claude) : affiche le guide', () => {
    const { out } = run([], false);
    expect(out).toContain('Instructions scoperun pour Claude Code');
    expect(out).toContain('## Gabarit de SCOPE.md');
  });
  it('avec TTY (lancé à la main) : message humain, pas le guide', () => {
    const { out } = run([], true);
    expect(out).toContain('lance npx scoperun');
    expect(out).not.toContain('Instructions scoperun');
  });
  it('--guide force le guide même dans un terminal', () => {
    expect(run(['--guide'], true).out).toContain('Instructions scoperun');
  });
});

describe('langue', () => {
  it('suit LANG', () => {
    expect(detectLang({ LANG: 'fr_FR.UTF-8' })).toBe('fr');
    expect(detectLang({ LANG: 'en_US.UTF-8' })).toBe('en');
    expect(detectLang({ LANG: 'de_DE.UTF-8' })).toBe('en');
  });
  it('sans LANG : suit la langue du système (Intl)', () => {
    expect(detectLang({}, 'fr-BE')).toBe('fr');
    expect(detectLang({}, 'nl-BE')).toBe('en');
    expect(detectLang({ LANG: 'C.UTF-8' }, 'fr-FR')).toBe('fr');
  });
  it('--lang force la langue', () => {
    expect(run(['--lang', 'en'], false).out).toContain('scoperun instructions for Claude Code');
    expect(run(['--lang=fr'], false, { LANG: 'en_US' }).out).toContain('Instructions scoperun pour Claude Code');
  });
});

describe('les deux guides', () => {
  const fr = readGuide('fr');
  const en = readGuide('en');
  const count = (s: string, re: RegExp) => (s.match(re) || []).length;

  it('ont les mêmes 12 questions', () => {
    for (let i = 1; i <= 12; i++) {
      expect(fr).toContain(`- Q${i} (`);
      expect(en).toContain(`- Q${i} (`);
    }
    expect(fr).not.toContain('- Q13');
    expect(en).not.toContain('- Q13');
  });
  it('ont les mêmes sections', () => {
    expect(count(fr, /^## /gm)).toBe(count(en, /^## /gm));
  });
  it('restent courts (< 1 500 tokens, estimation caractères / 4)', () => {
    expect(fr.length / 4).toBeLessThan(1500);
    expect(en.length / 4).toBeLessThan(1500);
    // Guide + SCOPE.md template, as Claude receives it.
    expect(buildGuideOutput('fr', '2030-01-01', 'npx scoperun').length / 4).toBeLessThan(2200);
  });
  it('pointent vers la bonne autre langue', () => {
    expect(fr).toContain('npx scoperun --lang en');
    expect(en).toContain('npx scoperun --lang fr');
  });
  it('se terminent par npx scoperun show et la phrase startrun', () => {
    for (const g of [fr, en]) {
      expect(g).toContain('npx scoperun show');
      expect(g).toContain('startrun');
    }
  });
  it('le gabarit reçoit la date et la version', () => {
    const out = buildGuideOutput('fr', '2030-01-02');
    const version = JSON.parse(readFileSync('package.json', 'utf8')).version;
    expect(out).toContain('date: 2030-01-02');
    expect(out).toContain(`scoperun: ${version}`);
  });
});

describe('arguments', () => {
  it('show avec un chemin', () => {
    expect(parseArgs(['show', 'docs/spec.md'])).toMatchObject({ command: 'show', file: 'docs/spec.md' });
  });
  it('version', () => {
    expect(run(['--version'], true).out.trim()).toMatch(/^\d+\.\d+\.\d+$/);
  });
});

describe('commande à rappeler dans le guide', () => {
  it('depuis npm : npx scoperun', () => {
    expect(invokeCommand('/home/x/.npm/_npx/abc/node_modules/scoperun')).toBe('npx scoperun');
    expect(invokeCommand('C:\\Users\\x\\AppData\\npm\\node_modules\\scoperun')).toBe('npx scoperun');
  });
  it('depuis une copie locale : le chemin exact avec node', () => {
    expect(invokeCommand('/home/x/scoperun')).toMatch(/^node ".*scoperun.js"$/);
  });
  it('le guide utilise cette commande partout', () => {
    const out = buildGuideOutput('fr', '2030-01-01', 'node "C:/x/bin/scoperun.js"');
    expect(out).not.toContain('npx scoperun');
    expect(out).toContain('node "C:/x/bin/scoperun.js" show');
    expect(out).toContain('node "C:/x/bin/scoperun.js" --lang en');
  });
});

describe('dossier du projet et fin', () => {
  it.each(['fr', 'en'] as const)('guide %s : dossier à créer si besoin, deux variantes de fin, /clear', (lang) => {
    const g = readGuide(lang);
    expect(g).toMatch(/dossier courant est vide|current folder is empty/);
    expect(g).toMatch(/\[Dossier courant\]|\[Current folder\]/);
    expect(g).toMatch(/\[Dossier créé\]|\[Created folder\]/);
    expect(g).toContain('/clear');
    expect(g).not.toMatch(/nouvelle fenêtre|new window/);
    expect(g).toContain('npx scoperun export');
    expect(g).toContain('claude.ai');
  });
});
