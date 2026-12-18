import { homeMetadata, HomePage } from '@/components/pages';
import type { Lang } from '@/i18n/config';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => homeMetadata((await params).lang as Lang);

export default async function Page({ params }: Props) {
  return <HomePage lang={(await params).lang as Lang} />;
}
