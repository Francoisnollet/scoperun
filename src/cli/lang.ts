export type Lang = 'fr' | 'en';

export function normalizeLang(value: string | undefined | null): Lang | null {
  if (!value) return null;
  const v = value.trim().toLowerCase();
  if (v.startsWith('fr')) return 'fr';
  if (v.startsWith('en')) return 'en';
  return null;
}

/** System language: LC_ALL > LC_MESSAGES > LANG > Intl locale. fr* -> fr, anything else -> en. */
export function detectLang(env: NodeJS.ProcessEnv = process.env, intlLocale?: string): Lang {
  for (const key of ['LC_ALL', 'LC_MESSAGES', 'LANG']) {
    const v = env[key];
    if (v && v !== 'C' && v !== 'POSIX' && !v.startsWith('C.')) {
      return normalizeLang(v) ?? 'en';
    }
  }
  const locale = intlLocale ?? Intl.DateTimeFormat().resolvedOptions().locale;
  return normalizeLang(locale) ?? 'en';
}
