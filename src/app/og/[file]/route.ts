import { posts } from '@/content/posts';
import { ogImage } from '@/lib/ogImage';

// Social images as real .png files: a static host decides the content type by the extension.
export const dynamic = 'force-static';
export const dynamicParams = false;

const titles = new Map([['home.png', 'Training made for you. Finally.'], ...posts.map((p) => [`${p.slug}.png`, p.title] as [string, string])]);

export const generateStaticParams = () => [...titles.keys()].map((file) => ({ file }));

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  return ogImage(titles.get((await params).file) ?? 'CREATE');
}
