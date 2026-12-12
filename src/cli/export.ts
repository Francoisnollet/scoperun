import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { renderPage } from '../spec/render.js';
import { parseSpec } from '../spec/parse.js';
import type { Lang } from './lang.js';

/**
 * `scoperun export`: the spec page as one standalone file (fonts inside, no server).
 * Used where the local page can't be opened, such as claude.ai, whose computer is in the cloud.
 * It prints what Claude must do next, so the guide stays short.
 */
const INSTALL: Record<Lang, string> = {
  fr: `Pour construire, il te faut Claude Code sur ton ordinateur :
– le plus simple : l'application Claude pour Windows ou Mac, onglet « Code » (abonnement payant) ;
– ou dans un terminal : sous Windows (PowerShell) \`irm https://claude.ai/install.ps1 | iex\`, sur Mac et Linux \`curl -fsSL https://claude.ai/install.sh | bash\`.
Installe aussi Node.js (nodejs.org, version LTS) : les outils comme startrun en ont besoin. Détails : https://code.claude.com/docs/en/overview`,
  en: `To build it, you need Claude Code on your computer:
– easiest: the Claude app for Windows or Mac, "Code" tab (paid plan);
– or in a terminal: on Windows (PowerShell) \`irm https://claude.ai/install.ps1 | iex\`, on Mac and Linux \`curl -fsSL https://claude.ai/install.sh | bash\`.
Also install Node.js (nodejs.org, LTS version): tools like startrun need it. Details: https://code.claude.com/docs/en/overview`,
};

export function exportMessage(lang: Lang, specPath: string, htmlPath: string): string {
  if (lang === 'fr') {
    return `Page enregistrée : ${htmlPath}

Instructions scoperun pour Claude : envoie à l'utilisateur les deux fichiers ${specPath} et ${htmlPath} (avec ton outil d'envoi de fichiers s'il existe), puis termine par ce message, mot pour mot :

« Ta spec est prête : télécharge SCOPE.md et scope.html. Ouvre scope.html d'un double-clic : c'est la page de ta spec, que tu peux aussi enregistrer en PDF.
Relis-la et tranche les questions en suspens : dis-moi ce que tu choisis, je mets les fichiers à jour.

${INSTALL.fr}

Ensuite, crée un dossier pour ton projet, mets-y SCOPE.md, ouvre Claude Code dedans et tape : lance npx startrun (il règle comment Claude travaille avec toi). Puis colle le prompt de l'étape 1 (bouton « Copier » sur la page). »

S'il tranche une question, mets ${specPath} à jour, relance cette commande et renvoie les deux fichiers.
`;
  }
  return `Page saved: ${htmlPath}

scoperun instructions for Claude: send the user both files ${specPath} and ${htmlPath} (with your file-sending tool if you have one), then end with this message, word for word:

"Your spec is ready: download SCOPE.md and scope.html. Double-click scope.html: it's your spec page, which you can also save as a PDF.
Read it and settle the open questions: tell me what you choose, I'll update the files.

${INSTALL.en}

Then create a folder for your project, put SCOPE.md in it, open Claude Code there and type: run npx startrun (it sets how Claude works with you). Then paste the step 1 prompt ("Copy" button on the page)."

If they settle a question, update ${specPath}, run this command again and send both files again.
`;
}

export function exportPage(fileArg: string | undefined, sysLang: Lang): { code: number; out: string } {
  const file = resolve(fileArg || 'SCOPE.md');
  if (!existsSync(file)) {
    return {
      code: 1,
      out: sysLang === 'fr'
        ? `Pas de spec ici (${fileArg || 'SCOPE.md'} introuvable).\n`
        : `No spec here (${fileArg || 'SCOPE.md'} not found).\n`,
    };
  }
  const markdown = readFileSync(file, 'utf8');
  const lang = parseSpec(markdown, sysLang).meta.langue;
  const htmlFile = join(dirname(file), 'scope.html');
  writeFileSync(htmlFile, renderPage(markdown, { fileName: basename(file), fallbackLang: lang, standalone: true }), 'utf8');
  const rel = (p: string) => relative(process.cwd(), p) || p;
  return { code: 0, out: exportMessage(lang, rel(file), rel(htmlFile)) };
}
