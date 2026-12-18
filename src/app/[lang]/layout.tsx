import type { ReactNode } from 'react';
import { layoutMetadata, SiteLayout, siteViewport } from '@/components/SiteLayout';
import { type Lang, TRANSLATIONS } from '@/i18n/config';

type Props = { params: Promise<{ lang: string }> };

export const viewport = siteViewport;
export const dynamicParams = false;
export const generateStaticParams = () => TRANSLATIONS.map((lang) => ({ lang }));
export const generateMetadata = async ({ params }: Props) => layoutMetadata((await params).lang as Lang);

export default async function Layout({ children, params }: Props & { children: ReactNode }) {
  return <SiteLayout lang={(await params).lang as Lang}>{children}</SiteLayout>;
}
