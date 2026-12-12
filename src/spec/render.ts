import { readFileSync } from 'node:fs';
import { Marked, type Token, type Tokens } from '../../src/vendor/marked.esm.js';
import { asset, VERSION } from '../paths.js';
import type { Lang } from '../cli/lang.js';
import { parseSpec, type SpecMeta } from './parse.js';

export const LINKS = {
  github: (tool: string) => `https://github.com/Francoisnollet/${tool}`,
};

const FAVICON = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
  '<rect x="10" y="10" width="50" height="50" rx="12" fill="#01304C"/>' +
  '<rect x="4" y="4" width="50" height="50" rx="12" fill="#D61E26"/>' +
  '<text x="29" y="37" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="19" fill="#fff">run</text></svg>',
);

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

type Strings = Record<string, string>;
export function strings(lang: Lang): Strings {
  return JSON.parse(readFileSync(asset('page', 'i18n', `${lang}.json`), 'utf8'));
}

function makeMarked(): Marked {
  const m = new Marked({ gfm: true });
  m.use({
    renderer: {
      // Raw HTML in the spec is shown as text, never executed.
      html(token: Tokens.HTML | Tokens.Tag) {
        return escapeHtml(token.text);
      },
      // No checkboxes: ticking one on the page would change nothing, which misleads beginners.
      // Older specs written with "- [ ]" show as plain bullets.
      checkbox() {
        return '';
      },
    },
  });
  return m;
}

const STEP_LABELS = /<li>(Objectif|Ce que Claude fait|Ce qu&#39;il te faut avant|Pas dans cette étape|Tu vérifies|Avant de mettre en ligne|Goal|What Claude does|What you need first|Not in this step|You check|Before going live)(\s?:)/g;

export interface Section {
  id: string;
  number: string | null;
  title: string;
  html: string;
  kind: 'normal' | 'questions' | 'prompt' | 'build';
}

export interface BuildStep {
  number: number;
  title: string;
}

export interface RenderedSpec {
  meta: SpecMeta;
  title: string;
  idea: string;
  sections: Section[];
  prompt: string | null;
  steps: BuildStep[];
}

const inlineText = (m: Marked, _tokens: Token[] | undefined, text: string) => m.parseInline(text) as string;

/** Split the spec into cover (h1 + first quote) and numbered sections (h2). */
export function renderSpec(markdown: string, fallbackLang: Lang = 'fr'): RenderedSpec {
  const { meta, body } = parseSpec(markdown, fallbackLang);
  const m = makeMarked();
  const tokens = m.lexer(body);

  let title = '';
  let idea = '';
  const before: Token[] = [];
  const groups: { heading: Tokens.Heading; tokens: Token[] }[] = [];

  for (const tok of tokens) {
    if (tok.type === 'heading' && (tok as Tokens.Heading).depth === 1 && !title && groups.length === 0) {
      title = inlineText(m, (tok as Tokens.Heading).tokens, (tok as Tokens.Heading).text);
      continue;
    }
    if (tok.type === 'blockquote' && title && !idea && groups.length === 0) {
      idea = m.parser((tok as Tokens.Blockquote).tokens) as string;
      continue;
    }
    if (tok.type === 'heading' && (tok as Tokens.Heading).depth === 2) {
      groups.push({ heading: tok as Tokens.Heading, tokens: [] });
      continue;
    }
    if (groups.length) groups[groups.length - 1].tokens.push(tok);
    else if (tok.type !== 'space') before.push(tok);
  }

  let prompt: string | null = null;
  const steps: BuildStep[] = [];
  const sections: Section[] = [];
  if (before.length) {
    sections.push({ id: 's0', number: null, title: '', html: m.parser(before) as string, kind: 'normal' });
  }
  groups.forEach((g, i) => {
    const numMatch = g.heading.text.match(/^\s*(\d+)\s*[.)]/);
    const number = numMatch ? numMatch[1] : null;
    let kind: Section['kind'] = 'normal';
    if (number === '10') kind = 'build';
    if (number === '11') kind = 'questions';
    if (number === '12') kind = 'prompt';
    if (kind === 'prompt') {
      const code = g.tokens.find((t) => t.type === 'code') as Tokens.Code | undefined;
      if (code) prompt = code.text;
    }
    let html: string;
    if (kind === 'build') {
      // Each build step (h3) gets its own block, so the page can add a copy button per step.
      const intro: Token[] = [];
      const blocks: { n: number; title: string; heading: Tokens.Heading; tokens: Token[] }[] = [];
      for (const tok of g.tokens) {
        if (tok.type === 'heading' && (tok as Tokens.Heading).depth === 3) {
          const h = tok as Tokens.Heading;
          const n = Number((h.text.match(/(\d+)/) || [])[1] || blocks.length + 1);
          blocks.push({ n, title: h.text, heading: h, tokens: [] });
        } else if (blocks.length) blocks[blocks.length - 1].tokens.push(tok);
        else intro.push(tok);
      }
      html = m.parser(intro) as string;
      for (const b of blocks) {
        steps.push({ number: b.n, title: b.title });
        // Bold the 5 labels (Objectif :, Ce que Claude fait :…) so each step scans at a glance.
        const body = (m.parser([b.heading, ...b.tokens]) as string)
          .replace(STEP_LABELS, '<li><strong>$1$2</strong>');
        html += `<div class="build-step" data-step="${b.n}">${body}__STEP_BUTTON_${b.n}__</div>`;
      }
    } else {
      html = m.parser(g.tokens) as string;
    }
    sections.push({
      id: `s${number ?? `x${i}`}`,
      number,
      title: inlineText(m, g.heading.tokens, g.heading.text),
      html,
      kind,
    });
  });

  if (!title) title = escapeHtml(meta.projet || strings(meta.langue).untitled);
  return { meta, title, idea, sections, prompt, steps };
}

/** Full standalone page. Raw markdown is embedded so download works even if the server has stopped. */
export function renderPage(markdown: string, opts: { fileName?: string; fallbackLang?: Lang; standalone?: boolean } = {}): string {
  const spec = renderSpec(markdown, opts.fallbackLang);
  const t = strings(spec.meta.langue);
  let css = readFileSync(asset('page', 'page.css'), 'utf8')
    .replaceAll('__PDF_FOOTER__', t.pdfFooter.replace(/"/g, '\\"'))
    .replaceAll('__PAGE__', t.page);
  if (opts.standalone) {
    // One file that opens anywhere (double-click, e-mail): fonts go inside as data URLs.
    css = css.replace(/url\("\/fonts\/((?:mono)?\d{3})\.woff2"\)/g, (_, w: string) => {
      const file = w === 'mono700' ? 'space-mono-700.woff2' : `space-grotesk-${w}.woff2`;
      return `url("data:font/woff2;base64,${readFileSync(asset('page', 'fonts', file)).toString('base64')}")`;
    });
  }
  const js = readFileSync(asset('page', 'page.js'), 'utf8');
  const shell = readFileSync(asset('page', 'page.html'), 'utf8');

  const tool = (name: string, when: string, state: 'done' | 'next' | 'later', link = true) => `
      <li class="step ${state}">
        <span class="dot" aria-hidden="true">${state === 'done' ? '✓' : ''}</span>
        <span class="name">${link ? `<a href="${LINKS.github(name)}" target="_blank" rel="noopener">${name}</a>` : escapeHtml(name)}</span>
        <span class="when">${escapeHtml(when)}</span>
        ${link ? `<span class="cmd">${escapeHtml(t.typeLabel)} <code>${escapeHtml(t.cmd.replace('{tool}', name))}</code></span>` : ''}
      </li>`;

  const journey = [
    tool('scoperun', t.done, 'done', false),
    tool('startrun', t.startrunWhen, 'next'),
    tool(t.buildName, t.buildWhen, 'later', false),
    spec.meta.mise_en_ligne ? tool('shiprun', t.shiprunWhen, 'later') : '',
  ].join('');

  const toc = spec.sections
    .filter((s) => s.title)
    .map((s) => `<li><a href="#${s.id}">${s.title}</a></li>`)
    .join('');

  const sectionsHtml = spec.sections
    .map((s) => {
      const head = s.title ? `<h2>${s.title}</h2>` : '';
      const hint = s.kind === 'questions' ? `<p class="hint">${escapeHtml(t.openQuestionsHint)}</p>` : '';
      const stepButton = (n: number) => spec.prompt === null ? ''
        : `<button class="btn small copy-prompt" type="button" data-step="${n}">${escapeHtml(t.copyStepPrompt.replace('{n}', String(n)))}</button>`;
      let html = s.html.replace(/__STEP_BUTTON_(\d+)__/g, (_, n: string) => stepButton(Number(n)));
      if (s.kind === 'prompt' && spec.prompt !== null) {
        // On the page, no [N] to replace by hand: a plain how-to, the step 1 prompt, and one button per step.
        html = `<p>${escapeHtml(t.howTo)}</p><pre><code>${escapeHtml(spec.prompt.split('[N]').join('1'))}</code></pre>`;
      }
      const copy = s.kind === 'prompt' && spec.prompt !== null && spec.steps.length
        ? `<div class="step-buttons">${spec.steps.map((st) => `<button class="btn small ghost copy-prompt" type="button" data-step="${st.number}">${escapeHtml(t.stepLabel)} ${st.number}</button>`).join('')}</div>`
        : '';
      return `<section id="${s.id}" class="sec ${s.kind}">${head}${hint}${html}${copy}</section>`;
    })
    .join('\n');

  const data = {
    markdown,
    fileName: opts.fileName || 'SCOPE.md',
    prompt: spec.prompt,
    copiedStep: t.copiedStep,
    copied: t.copied,
    pdfHint: t.pdfHint,
  };

  const fill: Record<string, string> = {
    LANG: t.htmlLang,
    TITLE_TEXT: escapeHtml(spec.title.replace(/<[^>]+>/g, '')),
    TITLE: spec.title,
    IDEA: spec.idea,
    DATE: escapeHtml(spec.meta.date || ''),
    SPECIFIED: escapeHtml(t.specified),
    JOURNEY_TITLE: escapeHtml(t.journeyTitle),
    JOURNEY: journey,
    IF_NEEDED: escapeHtml(t.ifNeeded),
    DIAGRUN_LINE: escapeHtml(t.diagrunLine),
    DIAGRUN_CMD: escapeHtml(t.cmd.replace('{tool}', 'diagrun')),
    TOC_TITLE: escapeHtml(t.toc),
    TOC: toc,
    SECTIONS: sectionsHtml,
    BTN_PDF: escapeHtml(t.downloadPdf),
    BTN_MD: escapeHtml(t.downloadMd),
    BTN_PROMPT: escapeHtml(t.copyPrompt),
    PROMPT_DISABLED: spec.prompt === null ? ' disabled' : '',
    STEP_OPTIONS: spec.steps.map((st) => `<option value="${st.number}">${escapeHtml(t.stepLabel)} ${st.number}</option>`).join('') || `<option value="1">${escapeHtml(t.stepLabel)} 1</option>`,
    STEP_SELECT_LABEL: escapeHtml(t.stepSelectLabel),
    VERSION: escapeHtml(VERSION),
    LOCAL: escapeHtml(t.local),
    GITHUB_URL: LINKS.github('scoperun'),
    PDF_FOOTER: escapeHtml(t.pdfFooter),
    CSS: css,
    JS: js,
    FAVICON: FAVICON,
    INSTALL: opts.standalone
      ? `<section class="install" aria-labelledby="install-title"><h2 id="install-title">${escapeHtml(t.installTitle)}</h2>${t.installHtml}</section>`
      : '',
    DATA: JSON.stringify(data).replace(/</g, '\\u003c'),
  };
  return shell.replace(/\{\{(\w+)\}\}/g, (_, k: string) => (k in fill ? fill[k] : ''));
}
