import { docMetadata, DocPage } from '@/components/pages';
import { type DocName, DOCS } from '@/content/posts';
import type { Lang } from '@/i18n/config';

type Props = { params: Promise<{ lang: string; doc: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => DOCS.map((doc) => ({ doc }));

export async function generateMetadata({ params }: Props) {
  const { lang, doc } = await params;
  return docMetadata(lang as Lang, doc as DocName);
}

export default async function Page({ params }: Props) {
  const { lang, doc } = await params;
  return <DocPage lang={lang as Lang} name={doc as DocName} />;
}
