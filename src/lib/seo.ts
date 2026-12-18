import type { Metadata } from 'next';
import { LANG_INFO, LANGS, type Lang } from '@/i18n/config';
import { localPath } from './content';
import { site } from './site';

/** The CRE logo, centered so that apps that crop the preview to a square (WhatsApp) show it whole. */
export const shareImage = { url: '/create-share.png', width: 1200, height: 630, alt: 'CREATE' };

/** Full address of a page in every language, so search engines show each person theirs. */
export function languageUrls(path: string): Record<Lang | 'x-default', string> {
  const url = (l: Lang) => `${site.url}${localPath(l, path).replace(/\/$/, '')}/`;
  return { ...(Object.fromEntries(LANGS.map((l) => [l, url(l)])) as Record<Lang, string>), 'x-default': url('en') };
}

/** Title, description, canonical address, translations and social preview of a page, given its English path. */
export function pageMetadata({ lang, title, description, path }: { lang: Lang; title: string; description: string; path: string }): Metadata {
  const languages = languageUrls(path);
  return {
    title,
    description,
    alternates: { canonical: languages[lang], languages },
    openGraph: { title, description, url: languages[lang], siteName: site.name, type: 'website', locale: LANG_INFO[lang].og, images: [shareImage] },
    twitter: { card: 'summary_large_image', title, description },
  };
}
