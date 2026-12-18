import type { Metadata } from 'next';
import { site } from './site';

/** Title, description, canonical address and social preview of a page. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: 'website', locale: 'en_US', images: ['/og/home.png'] },
    twitter: { card: 'summary_large_image', title, description },
  };
}
