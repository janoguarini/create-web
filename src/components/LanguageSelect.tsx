'use client';

import { usePathname } from 'next/navigation';
import { LANG_INFO, LANG_KEY, LANGS, type Lang } from '@/i18n/config';

/** Opens the same page in another language and remembers the choice in this browser. */
export function LanguageSelect({ lang, label, slugs, basePath }: { lang: Lang; label: string; slugs: Record<Lang, string>[]; basePath: string }) {
  const pathname = usePathname();

  function go(to: Lang) {
    try {
      localStorage.setItem(LANG_KEY, to);
    } catch {
      // Private browsing may refuse it: the page still changes.
    }
    const parts = pathname.split('/').filter(Boolean);
    if (parts[0] === lang) parts.shift();
    if (parts[0] === 'blog' && parts[1]) parts[1] = slugs.find((s) => s[lang] === parts[1])?.[to] ?? '';
    const path = [to === 'en' ? '' : to, ...parts].filter(Boolean).join('/');
    // A full load, because each language has its own document.
    window.location.assign(`${basePath}/${path}${path ? '/' : ''}`);
  }

  return (
    <label className="lang">
      <span aria-hidden="true">{lang.toUpperCase()}</span>
      <select aria-label={label} value={lang} onChange={(e) => go(e.target.value as Lang)}>
        {LANGS.map((l) => <option key={l} value={l} lang={LANG_INFO[l].tag}>{LANG_INFO[l].name}</option>)}
      </select>
    </label>
  );
}
