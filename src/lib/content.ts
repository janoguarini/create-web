import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { type DocName, type PostInfo, POSTS } from '@/content/posts';
import { LANG_INFO, LANGS, type Lang } from '@/i18n/config';
import { parseFile } from './markup';

const read = (lang: Lang, name: string) => parseFile(readFileSync(join(process.cwd(), 'content', lang, `${name}.md`), 'utf8'));

export interface Post extends PostInfo {
  slug: string;
  title: string;
  description: string;
  body: string;
  sources: string;
}

export function getPost(lang: Lang, info: PostInfo): Post {
  const { fields, body } = read(lang, `blog/${info.key}`);
  const [text, sources] = body.split('\n---\n');
  return { ...info, slug: fields.slug, title: fields.title, description: fields.description, body: text, sources };
}

export const getPosts = (lang: Lang) => POSTS.map((p) => getPost(lang, p));
export const findPost = (lang: Lang, slug: string) => getPosts(lang).find((p) => p.slug === slug);

export function getDoc(lang: Lang, name: DocName) {
  const { fields, body } = read(lang, name);
  return { title: fields.title, description: fields.description, heading: fields.heading, lead: fields.lead, body };
}

/** Address in each language of a page, given its English path ("/", "/blog", "/blog/<key>", "/privacy"). */
export function localPath(lang: Lang, path: string): string {
  const key = path.match(/^\/blog\/([^/]+)/)?.[1];
  let local = path;
  if (key) {
    const info = POSTS.find((p) => p.key === key);
    if (!info) throw new Error(`Unknown article in a link: ${path}`);
    local = `/blog/${getPost(lang, info).slug}`;
  }
  return lang === 'en' ? local : `/${lang}${local === '/' ? '' : local}`;
}

/** Links written in the texts: internal ones go to the same language, and the stores' help to its translation. */
export function localHref(lang: Lang, href: string): string {
  if (href.startsWith('/')) return localPath(lang, href);
  const info = LANG_INFO[lang];
  if (href.startsWith('https://support.apple.com/en-us/')) return href.replace('en-us', info.apple);
  if (href.startsWith('https://support.google.com/')) return href + info.google;
  return href;
}

/** The address of each article in every language, for the language selector. */
export const postSlugs = (): Record<Lang, string>[] =>
  POSTS.map((p) => Object.fromEntries(LANGS.map((l) => [l, getPost(l, p).slug])) as Record<Lang, string>);
