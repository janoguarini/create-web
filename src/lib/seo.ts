import type { Metadata } from 'next';
import { site } from './site';

/** The CRE logo, centered so that apps that crop the preview to a square (WhatsApp) show it whole. */
export const shareImage = { url: '/create-share.png', width: 1200, height: 630, alt: 'CREATE' };

/** Title, description, canonical address and social preview of a page. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: 'website', locale: 'en_US', images: [shareImage] },
    twitter: { card: 'summary_large_image', title, description },
  };
}
