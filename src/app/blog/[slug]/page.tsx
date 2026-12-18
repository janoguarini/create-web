import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AppCta, JsonLd, PostCard } from '@/components/ui';
import { findPost, posts } from '@/content/posts';
import { shareImage } from '@/lib/seo';
import { formatDate, site } from '@/lib/site';

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: path },
    openGraph: { title: post.title, description: post.description, url: path, siteName: site.name, type: 'article', locale: 'en_US', publishedTime: post.published, modifiedTime: post.updated ?? post.published, images: [shareImage] },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description },
  };
}

export default async function Article({ params }: Props) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  const url = `${site.url}/blog/${post.slug}/`;
  const related = post.related.map(findPost).filter((p) => !!p);
  return (
    <>
      <article className="narrow">
        <header className="page-head">
          <p style={{ marginBottom: 18 }}><Link href="/blog">Blog</Link></p>
          <h1>{post.title}</h1>
          <p className="meta">By the CREATE team · <time dateTime={post.updated ?? post.published}>{formatDate(post.updated ?? post.published)}</time> · {post.minutes} min read</p>
        </header>
        <div className="prose" style={{ paddingBottom: 48 }}>
          {post.body}
          <div className="callout"><p>This article is general information, not medical advice. If you have pain, an injury or a medical condition, or if you’re pregnant or postpartum, talk to a qualified professional before you train.</p></div>
          <h2>Sources</h2>
          <ul>{post.sources.map((s) => <li key={s.url}><a href={s.url}>{s.label}</a></li>)}</ul>
        </div>
      </article>
      <div className="wrap" style={{ paddingBottom: 72 }}>
        <AppCta title="Want a plan made for you?" />
        <h2 style={{ margin: '64px 0 28px' }}>Read next</h2>
        <div className="posts">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </div>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.description,
            datePublished: post.published,
            dateModified: post.updated ?? post.published,
            image: `${site.url}${shareImage.url}`,
            mainEntityOfPage: url,
            inLanguage: 'en-US',
            author: { '@id': `${site.url}/#org` },
            publisher: { '@id': `${site.url}/#org` },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${site.url}/blog/` },
              { '@type': 'ListItem', position: 3, name: post.title, item: url },
            ],
          },
        ],
      }} />
    </>
  );
}
