import { postMetadata, PostPage } from '@/components/pages';
import { getPosts } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPosts('en').map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => postMetadata('en', (await params).slug);

export default async function Page({ params }: Props) {
  return <PostPage lang="en" slug={(await params).slug} />;
}
