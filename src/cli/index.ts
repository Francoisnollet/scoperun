import { mkdirSync, writeFileSync } from 'node:fs';
import { buildGuideOutput, HUMAN_MESSAGE, PLAN_B_LINE } from './guide.js';
import { detectLang, normalizeLang, type Lang } from './lang.js';
import { show, serve } from './show.js';
import { exportPage } from './export.js';
import { VERSION } from '../paths.js';

export interface ParsedArgs {
  command: 'guide' | 'show' | 'export' | 'serve' | 'version' | 'help';
  lang: Lang | null;
  forceGuide: boolean;
  toFile: boolean;
  file?: string;
  port?: number;
}

export function parseArgs(argv: string[]): ParsedArgs {
  const out: ParsedArgs = { command: 'guide', lang: null, forceGuide: false, toFile: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === 'show') out.command = 'show';
    else if (a === 'export') out.command = 'export';
    else if (a === '__serve') out.command = 'serve';
    else if (a === '--version' || a === '-v') out.command = 'version';
    else if (a === '--help' || a === '-h') out.command = 'help';
    else if (a === '--guide') out.forceGuide = true;
    else if (a === '--file') out.toFile = true;
    else if (a === '--spec') out.file = argv[++i];
    else if (a === '--port') out.port = Number(argv[++i]);
    else if (a === '--lang') out.lang = normalizeLang(argv[++i]);
    else if (a.startsWith('--lang=')) out.lang = normalizeLang(a.slice(7));
    else if ((out.command === 'show' || out.command === 'export') && !a.startsWith('-') && !out.file) out.file = a;
  }
  return out;
}

const HELP = `scoperun ${VERSION}

  npx scoperun              guide d'entretien pour Claude Code / interview guide for Claude Code
  npx scoperun --lang fr|en langue du guide / guide language
  npx scoperun show [file]  ouvre la page de la spec / open the spec page (default: SCOPE.md)
  npx scoperun export [file] enregistre la page dans scope.html, sans serveur / save the page as scope.html, no server
  npx scoperun --guide      affiche le guide même dans un terminal / print the guide even in a terminal
  npx scoperun --file       écrit le guide dans .scoperun/guide.md / write the guide to .scoperun/guide.md
  npx scoperun --version
`;

export interface Io {
  isTTY: boolean;
  write: (s: string) => void;
  env: NodeJS.ProcessEnv;
}

/** Everything except `show`/`serve`, pure enough to test. */
export function runText(args: ParsedArgs, io: Io): number {
  const lang = args.lang ?? detectLang(io.env);
  if (args.command === 'version') { io.write(`${VERSION}\n`); return 0; }
  if (args.command === 'help') { io.write(HELP); return 0; }
  if (io.isTTY && !args.forceGuide && !args.toFile) {
    io.write(`${HUMAN_MESSAGE[lang]}\n`);
    return 0;
  }
  const guide = buildGuideOutput(lang);
  if (args.toFile) {
    mkdirSync('.scoperun', { recursive: true });
    writeFileSync('.scoperun/guide.md', guide, 'utf8');
    io.write(`${PLAN_B_LINE[lang]}\n`);
    return 0;
  }
  io.write(guide);
  return 0;
}

export async function main(argv: string[]): Promise<void> {
  const args = parseArgs(argv);
  if (args.command === 'serve') {
    serve(args.file!, args.port!, args.lang ?? 'fr');
    return;
  }
  if (args.command === 'export') {
    const r = exportPage(args.file, args.lang ?? detectLang());
    process.stdout.write(r.out);
    process.exitCode = r.code;
    return;
  }
  if (args.command === 'show') {
    process.exitCode = await show(args.file, args.lang ?? detectLang());
    return;
  }
  process.exitCode = runText(args, {
    isTTY: !!process.stdout.isTTY,
    write: (s) => process.stdout.write(s),
    env: process.env,
  });
}
