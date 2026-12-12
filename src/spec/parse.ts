import type { Lang } from '../cli/lang.js';
import { normalizeLang } from '../cli/lang.js';

export interface SpecMeta {
  projet?: string;
  date?: string;
  langue: Lang;
  scoperun?: string;
  mise_en_ligne: boolean;
  donnees_sensibles: boolean;
  raw: Record<string, string>;
}

const YES = new Set(['oui', 'yes', 'true', 'o', 'y']);

export function toBool(v: string | undefined): boolean {
  return !!v && YES.has(v.trim().toLowerCase());
}

/** Minimal front matter parser (key: value lines between --- fences). */
export function parseSpec(markdown: string, fallbackLang: Lang = 'fr'): { meta: SpecMeta; body: string } {
  const text = markdown.replace(/^﻿/, '').replace(/\r\n/g, '\n');
  const raw: Record<string, string> = {};
  let body = text;
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (m) {
    body = text.slice(m[0].length);
    for (const line of m[1].split('\n')) {
      const kv = line.match(/^\s*([\w-]+)\s*:\s*(.*?)\s*(#.*)?$/);
      if (kv) raw[kv[1]] = kv[2].replace(/^["']|["']$/g, '');
    }
  }
  return {
    meta: {
      projet: raw.projet,
      date: raw.date,
      langue: normalizeLang(raw.langue) ?? fallbackLang,
      scoperun: raw.scoperun,
      mise_en_ligne: toBool(raw.mise_en_ligne),
      donnees_sensibles: toBool(raw.donnees_sensibles),
      raw,
    },
    body,
  };
}
