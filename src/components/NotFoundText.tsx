'use client';

import { useEffect, useState } from 'react';
import { LANG_INFO, LANGS, type Lang, pickLanguage } from '@/i18n/config';

/** One 404 file serves every address, so the language is chosen in the browser. */
export function NotFoundText({ texts, basePath }: { texts: Record<Lang, { title: string; text: string; home: string }>; basePath: string }) {
  const [lang, setLang] = useState<Lang>('en');
  useEffect(() => {
    const inAddress = window.location.pathname.slice(basePath.length).split('/')[1];
    setLang(pickLanguage(inAddress, navigator.languages, LANGS) as Lang);
  }, [basePath]);
  const t = texts[lang];
  return (
    <div className="narrow page-head" lang={LANG_INFO[lang].tag} style={{ paddingBottom: 120 }}>
      <h1>{t.title}</h1>
      <p className="lead">{t.text} <a href={`${basePath}/${lang === 'en' ? '' : `${lang}/`}`}>{t.home}</a></p>
    </div>
  );
}
