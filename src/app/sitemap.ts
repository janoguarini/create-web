import type { MetadataRoute } from 'next';
import { posts } from '@/content/posts';
import { LEGAL_UPDATED, site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    { url: `${site.url}/blog/`, lastModified: posts.map((p) => p.updated ?? p.published).sort().at(-1) },
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.updated ?? p.published })),
    { url: `${site.url}/support/` },
    ...['privacy', 'health-data', 'terms', 'delete-account'].map((p) => ({ url: `${site.url}/${p}/`, lastModified: LEGAL_UPDATED })),
  ];
}
