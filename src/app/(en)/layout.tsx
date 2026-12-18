import type { ReactNode } from 'react';
import { layoutMetadata, SiteLayout, siteViewport } from '@/components/SiteLayout';

export const metadata = layoutMetadata('en');
export const viewport = siteViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
