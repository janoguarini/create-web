import type { MetadataRoute } from 'next';
import { DOCS, POSTS } from '@/content/posts';
import { LANGS } from '@/i18n/config';
import { languageUrls } from '@/lib/seo';
import { LEGAL_UPDATED } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: '/' },
    { path: '/blog', lastModified: POSTS.map((p) => p.updated ?? p.published).sort().at(-1) },
    ...POSTS.map((p) => ({ path: `/blog/${p.key}`, lastModified: p.updated ?? p.published })),
    ...DOCS.map((d) => ({ path: `/${d}`, lastModified: d === 'support' ? undefined : LEGAL_UPDATED })),
  ];
  return pages.flatMap(({ path, lastModified }) => {
    const languages = languageUrls(path);
    return LANGS.map((l) => ({ url: languages[l], lastModified, alternates: { languages } }));
  });
}
