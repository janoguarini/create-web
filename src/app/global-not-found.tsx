import type { Metadata } from 'next';
import { NotFoundText } from '@/components/NotFoundText';
import { layoutMetadata, SiteLayout } from '@/components/SiteLayout';
import { getDict } from '@/i18n';
import { LANGS, type Lang } from '@/i18n/config';
import { basePath } from '@/lib/site';

export const metadata: Metadata = { ...layoutMetadata('en'), title: '404 | CREATE', robots: { index: false } };

export default function NotFound() {
  const texts = Object.fromEntries(LANGS.map((l) => [l, getDict(l).notFound])) as Record<Lang, ReturnType<typeof getDict>['notFound']>;
  return <SiteLayout lang="en"><NotFoundText texts={texts} basePath={basePath} /></SiteLayout>;
}
