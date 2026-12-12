import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { asset, ROOT, VERSION } from '../paths.js';
import type { Lang } from './lang.js';

export function readGuide(lang: Lang): string {
  return readFileSync(asset('guide', `guide.${lang}.md`), 'utf8');
}

export function readTemplate(lang: Lang, date = today()): string {
  return readFileSync(asset('template', `spec.${lang}.md`), 'utf8')
    .replaceAll('{{date}}', date)
    .replaceAll('{{version}}', VERSION);
}

export function today(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/**
 * The command Claude should use to call scoperun again (show, --lang).
 * From npm (npx or a global install) it is `npx scoperun`; from a local copy (testing before
 * publishing) `npx scoperun` would not find it, so we give the exact `node "<path>"` command.
 */
export function invokeCommand(root: string = ROOT): string {
  return /[\\/]node_modules[\\/]/.test(root) ? 'npx scoperun' : `node "${join(root, 'bin', 'scoperun.js')}"`;
}

/** What Claude reads: the guide, then the SCOPE.md template. */
export function buildGuideOutput(lang: Lang, date = today(), invoke = invokeCommand()): string {
  const title = lang === 'fr' ? '## Gabarit de SCOPE.md' : '## SCOPE.md template';
  const guide = readGuide(lang).replaceAll('npx scoperun', invoke);
  return `${guide.trimEnd()}\n\n${title}\n\n\`\`\`\`markdown\n${readTemplate(lang, date).trimEnd()}\n\`\`\`\`\n`;
}

export const HUMAN_MESSAGE: Record<Lang, string> = {
  fr: [
    'scoperun se lance depuis Claude Code.',
    'Ouvre Claude Code dans ce dossier et tape : lance npx scoperun',
    '',
    'Démarre avec Claude Code en 12 questions, du fonctionnel de ton app jusqu\'au design.',
  ].join('\n'),
  en: [
    'scoperun runs from Claude Code.',
    'Open Claude Code in this folder and type: run npx scoperun',
    '',
    'Start with Claude Code in 12 questions, from what your app does to how it looks.',
  ].join('\n'),
};

export const PLAN_B_LINE: Record<Lang, string> = {
  fr: 'Lis .scoperun/guide.md et suis-le maintenant.',
  en: 'Read .scoperun/guide.md and follow it now.',
};
