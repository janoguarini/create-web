/** Languages of the site. English lives at the root and the others under their code: /es, /fr… */
export const LANGS = ['en', 'es', 'fr', 'pt', 'it'] as const;
export type Lang = (typeof LANGS)[number];
export const TRANSLATIONS = LANGS.filter((l) => l !== 'en');

/** `tag` is the language of the text and its dates. The rest localizes links to the stores' help pages. */
export const LANG_INFO: Record<Lang, { name: string; tag: string; og: string; apple: string; google: string }> = {
  en: { name: 'English', tag: 'en', og: 'en_US', apple: 'en-us', google: '' },
  es: { name: 'Español', tag: 'es', og: 'es_LA', apple: 'es-lamr', google: '?hl=es-419' },
  fr: { name: 'Français', tag: 'fr', og: 'fr_FR', apple: 'fr-fr', google: '?hl=fr' },
  pt: { name: 'Português', tag: 'pt-BR', og: 'pt_BR', apple: 'pt-br', google: '?hl=pt-BR' },
  it: { name: 'Italiano', tag: 'it', og: 'it_IT', apple: 'it-it', google: '?hl=it' },
};

/** Where a language choice made with the selector is remembered, only in the visitor's browser. */
export const LANG_KEY = 'lang';

/**
 * Language for a visit to the home page: the one chosen before, or the first of the phone's languages
 * that the site has. It also runs as an inline script, so it can't use anything from outside.
 */
export function pickLanguage(chosen: string | null, preferred: readonly string[], available: readonly string[]): string {
  if (chosen && available.includes(chosen)) return chosen;
  return preferred.map((p) => p.slice(0, 2).toLowerCase()).find((p) => available.includes(p)) ?? 'en';
}
