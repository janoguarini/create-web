import { postMetadata, PostPage } from '@/components/pages';
import type { Lang } from '@/i18n/config';
import { getPosts } from '@/lib/content';

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { lang: string } }) => getPosts(params.lang as Lang).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  return postMetadata(lang as Lang, slug);
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  return <PostPage lang={lang as Lang} slug={slug} />;
}
