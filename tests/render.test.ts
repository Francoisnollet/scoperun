import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { renderPage, renderSpec } from '../dist/spec/render.js';
import { parseSpec } from '../dist/spec/parse.js';

const fixture = (name: string) => readFileSync(`fixtures/specs/${name}`, 'utf8');
const all = readdirSync('fixtures/specs').filter((f) => f.endsWith('.md'));

describe('fixtures au gabarit', () => {
  it.each(all)('%s a ses 12 sections numérotées et un prompt', (name) => {
    const spec = renderSpec(fixture(name));
    expect(spec.sections.map((s) => s.number)).toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']);
    expect(spec.prompt).toBeTruthy();
    expect(spec.title).not.toBe('');
    expect(spec.idea).not.toBe('');
  });
  it.each(all)('%s respecte les règles startrun / shiprun / diagrun', (name) => {
    const md = fixture(name);
    const { meta } = parseSpec(md);
    expect(md).toContain('diagrun');
    expect(md.includes('shiprun')).toBe(meta.mise_en_ligne);
    expect(/startrun avant|startrun before/i.test(md)).toBe(meta.donnees_sensibles);
    expect(md).not.toContain('- [ ]');
    expect(md).toMatch(/(lance|run) npx diagrun/);
    expect(md).not.toMatch(/<[a-z][^>]*>|\(seulement si|\(only if/);
    expect(md).toMatch(/### (Étape|Step) \d+ — (Habillage|Dressing it up)\n(?![\s\S]*### (Étape|Step))/);
  });
});

const LABELS = {
  fr: ['- Objectif :', '- Ce que Claude fait :', "- Ce qu'il te faut avant :", '- Pas dans cette étape :', '- Tu vérifies :'],
  en: ['- Goal:', '- What Claude does:', '- What you need first:', '- Not in this step:', '- You check:'],
};

describe('étapes de construction', () => {
  it.each(all)('%s : chaque étape a ses 5 lignes, 3 à 5 étapes', (name) => {
    const md = fixture(name);
    const lang = parseSpec(md).meta.langue;
    const steps = md.split(/\n### (?:Étape|Step) \d+/).slice(1);
    expect(steps.length).toBeGreaterThanOrEqual(3);
    expect(steps.length).toBeLessThanOrEqual(5);
    for (const st of steps) for (const label of LABELS[lang]) expect(st).toContain(label);
  });
  it.each(all)('%s : le prompt est celui du gabarit, réutilisable avec [N]', (name) => {
    const spec = renderSpec(fixture(name));
    const tpl = renderSpec(readFileSync(`src/template/spec.${spec.meta.langue}.md`, 'utf8'));
    expect(spec.prompt).toContain('[N]');
    expect(spec.prompt).toBe(tpl.prompt);
    expect(spec.steps.map((s) => s.number)).toEqual(spec.steps.map((_, i) => i + 1));
    expect(spec.prompt).toMatch(/vérifie que les logiciels|check that the required software/);
    expect(spec.prompt).toMatch(/propose de me guider pas à pas|offer to guide me step by step/);
    expect(spec.prompt).toMatch(/ne me demande jamais de te l'envoyer|never ask me to send it/);
  });
  it.each(all)('%s : l\'étape 1 commence par la mise en place du projet', (name) => {
    const md = fixture(name);
    const step1 = md.split(/\n### (?:Étape|Step) /)[1];
    expect(step1).toMatch(/(Ce que Claude fait|What Claude does)\s?:\n  - (mettre en place le projet|set up the project)/);
  });
  it('la page a un bouton de copie par étape et un sélecteur', () => {
    const html = renderPage(fixture('1-site-vitrine-fr.md'));
    for (const n of [1, 2, 3, 4]) expect(html).toContain(`Copier le prompt de l&#39;étape ${n}`);
    expect(html).toContain('<select id="step-select"');
    expect((html.match(/<option value="/g) || []).length).toBe(4);
    const s12 = html.slice(html.indexOf('id="s12"'));
    expect(s12.slice(0, s12.indexOf('</section>'))).not.toContain('[N]');
    expect(html).toContain('Fais uniquement l&#39;étape 1, rien d&#39;autre.');
  });
});

describe('page', () => {
  it('langue de la page = langue de la spec', () => {
    expect(renderPage(fixture('1-site-vitrine-fr.md'))).toContain('<html lang="fr">');
    expect(renderPage(fixture('3-outil-perso-en.md'))).toContain('<html lang="en">');
    expect(renderPage(fixture('3-outil-perso-en.md'))).toContain('Your journey');
  });
  it('shiprun dans le parcours seulement si mise en ligne', () => {
    expect(renderPage(fixture('1-site-vitrine-fr.md'))).toContain('github.com/Francoisnollet/shiprun');
    expect(renderPage(fixture('2-appli-equipe-fr.md'))).not.toContain('github.com/Francoisnollet/shiprun');
    expect(renderPage(fixture('3-outil-perso-en.md'))).not.toContain('github.com/Francoisnollet/shiprun');
  });
  it('startrun, diagrun et allrun toujours présents ; mention PDF', () => {
    const html = renderPage(fixture('2-appli-equipe-fr.md'));
    expect(html).toContain('github.com/Francoisnollet/startrun');
    expect(html).not.toContain('allrun.be');
    expect(html).not.toContain('Pas encore Claude Code');
    expect(html).toContain('<code>lance npx startrun</code>');
    expect(html).toContain('<code>lance npx diagrun</code>');
    expect(html).not.toContain('<input');
    expect(html).toContain('Cadré avec scoperun · allrun');
  });
  it('le HTML brut de la spec n\'est jamais exécuté', () => {
    const html = renderPage('---\nlangue: fr\n---\n# T\n\n> idée\n\n## 1. A\n<script>alert(1)</script>\n<img src=x onerror=alert(1)>\n');
    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).not.toContain('<img src=x');
  });
  it('le markdown brut est embarqué pour le téléchargement, sans casser la page', () => {
    const html = renderPage('---\nlangue: fr\n---\n# T\n\n## 1. A\ntexte </script> fin\n');
    expect(html.match(/<\/script>/g)!.length).toBe(2);
  });
  it('yes/no et oui/non sont compris', () => {
    expect(parseSpec('---\nmise_en_ligne: yes\ndonnees_sensibles: non\n---\n').meta).toMatchObject({ mise_en_ligne: true, donnees_sensibles: false });
  });
});
