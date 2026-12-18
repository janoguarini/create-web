import { blogMetadata, BlogPage } from '@/components/pages';
import type { Lang } from '@/i18n/config';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => blogMetadata((await params).lang as Lang);

export default async function Page({ params }: Props) {
  return <BlogPage lang={(await params).lang as Lang} />;
}
