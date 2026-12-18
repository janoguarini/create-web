import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DeleteForm } from '@/components/DeleteForm';
import { Emoji } from '@/components/Emoji';
import { Inline, Markup } from '@/components/Markup';
import { AppCta, JsonLd, PostCard, StoreButtons } from '@/components/ui';
import { type DocName, POSTS } from '@/content/posts';
import { getDict } from '@/i18n';
import { LANG_INFO, type Lang } from '@/i18n/config';
import { findPost, getDoc, getPost, getPosts, localPath } from '@/lib/content';
import { pageMetadata, shareImage } from '@/lib/seo';
import { basePath, formatDate, LEGAL_UPDATED, site } from '@/lib/site';

// Each page once, for every language. The files in src/app only give them an address.

const FEATURES = [{ emoji: '🎯' }, { emoji: '💬' }, { emoji: '🏆' }, { emoji: '🥗' }, { emoji: '🔒' }];

export function homeMetadata(lang: Lang): Metadata {
  const t = getDict(lang).meta;
  const { openGraph, alternates } = pageMetadata({ lang, title: t.shareTitle, description: t.shareDescription, path: '/' });
  return { alternates, openGraph, twitter: { card: 'summary_large_image' } };
}

export function HomePage({ lang }: { lang: Lang }) {
  const t = getDict(lang).home;
  return (
    <>
      <div className="wrap hero" id="download">
        <div className="pitch">
          <p className="byline">CREATE {t.byline}</p>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </div>
        <div className="stage"><Phone lang={lang} /></div>
        <div className="get">
          <StoreButtons lang={lang} />
          <p className="note">{t.note}</p>
        </div>
      </div>

      <section className="band white">
        <div className="wrap">
          <h2>{t.featuresTitle}</h2>
          <div className="features">
            {t.features.map((f, i) => (
              <div key={f.title} className={i === 0 ? 'feature dark' : 'feature'}>
                <span className="e"><Emoji e={FEATURES[i].emoji} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>{t.stepsTitle}</h2>
          <ol className="steps">{t.steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <h2>{t.blogTitle}</h2>
          <div className="posts">{getPosts(lang).slice(0, 3).map((p) => <PostCard key={p.key} lang={lang} post={p} />)}</div>
          <p style={{ marginTop: 28 }}><Link href={localPath(lang, '/blog')}>{t.blogLink}</Link></p>
        </div>
      </section>

      <section className="band">
        <div className="narrow">
          <h2 style={{ marginBottom: 28 }}>{t.faqTitle}</h2>
          {t.faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </section>

      <div className="wrap" style={{ paddingBottom: 80 }}><AppCta lang={lang} title={t.cta} /></div>

      {site.appStoreUrl || site.playStoreUrl ? (
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'MobileApplication',
          name: site.name,
          applicationCategory: 'HealthApplication',
          operatingSystem: [site.appStoreUrl && 'iOS', site.playStoreUrl && 'Android'].filter(Boolean).join(', '),
          url: site.url,
          installUrl: site.appStoreUrl ?? site.playStoreUrl,
          publisher: { '@id': `${site.url}/#org` },
        }} />
      ) : null}
    </>
  );
}

/** Illustration of the app's Train tab. Replace it with a real screenshot once the content is final. */
function Phone({ lang }: { lang: Lang }) {
  const t = getDict(lang).phone;
  return (
    <div className="phone" role="img" aria-label={t.label}>
      <b className="hi">{t.hi} <Emoji e="👋" /></b>
      <div className="today">
        <span>{t.today}</span>
        <b>{t.workout} <Emoji e="🍑" /></b>
        <span>{t.details}</span>
        <span className="go">▶︎ {t.start}</span>
      </div>
      <div className="card">
        <b>{t.week}</b>
        <div className="week">{['✓', '✓', '3', '4'].map((d, i) => <i key={i} className={i < 2 ? 'on' : undefined}>{d}</i>)}</div>
      </div>
      <div className="two">
        <div className="card"><span className="big"><Emoji e="🔥" /></span><b>{t.streak}</b></div>
        <div className="card"><span className="big"><Emoji e="🏆" /></span><b>{t.record}</b></div>
      </div>
      <div className="tabs"><span><Emoji e="🏋️‍♀️" /></span><span><Emoji e="📈" /></span><span><Emoji e="🎯" /></span><span><Emoji e="🥗" /></span><span><Emoji e="👤" /></span></div>
    </div>
  );
}

export function blogMetadata(lang: Lang): Metadata {
  const t = getDict(lang).blog;
  return pageMetadata({ lang, title: t.metaTitle, description: t.metaDescription, path: '/blog' });
}

export function BlogPage({ lang }: { lang: Lang }) {
  const t = getDict(lang).blog;
  return (
    <div className="wrap" style={{ paddingBottom: 80 }}>
      <header className="page-head">
        <h1>{t.title}</h1>
        <p className="lead">{t.lead}</p>
      </header>
      <div className="posts">{getPosts(lang).map((p) => <PostCard key={p.key} lang={lang} post={p} />)}</div>
    </div>
  );
}

export function postMetadata(lang: Lang, slug: string): Metadata {
  const post = findPost(lang, slug);
  if (!post) return {};
  const meta = pageMetadata({ lang, title: post.title, description: post.description, path: `/blog/${post.key}` });
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', publishedTime: post.published, modifiedTime: post.updated ?? post.published } };
}

export function PostPage({ lang, slug }: { lang: Lang; slug: string }) {
  const post = findPost(lang, slug);
  if (!post) notFound();
  const t = getDict(lang);
  const url = `${site.url}${localPath(lang, `/blog/${post.key}`)}/`;
  const date = post.updated ?? post.published;
  const related = post.related.map((key) => getPost(lang, POSTS.find((p) => p.key === key)!));
  return (
    <>
      <article className="narrow">
        <header className="page-head">
          <p style={{ marginBottom: 18 }}><Link href={localPath(lang, '/blog')}>{t.nav.blog}</Link></p>
          <h1>{post.title}</h1>
          <p className="meta">{t.blog.author} · <time dateTime={date}>{formatDate(date, lang)}</time> · {post.minutes} {t.blog.read}</p>
        </header>
        <div className="prose" style={{ paddingBottom: 48 }}>
          <Markup lang={lang} text={post.body} />
          <div className="callout"><p>{t.blog.disclaimer}</p></div>
          <h2>{t.blog.sources}</h2>
          <Markup lang={lang} text={post.sources} />
        </div>
      </article>
      <div className="wrap" style={{ paddingBottom: 72 }}>
        <AppCta lang={lang} title={t.blog.cta} />
        <h2 style={{ margin: '64px 0 28px' }}>{t.blog.next}</h2>
        <div className="posts">{related.map((p) => <PostCard key={p.key} lang={lang} post={p} />)}</div>
      </div>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.description,
            datePublished: post.published,
            dateModified: date,
            image: `${site.url}${shareImage.url}`,
            mainEntityOfPage: url,
            inLanguage: LANG_INFO[lang].tag,
            author: { '@id': `${site.url}/#org` },
            publisher: { '@id': `${site.url}/#org` },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: site.name, item: `${site.url}${localPath(lang, '/').replace(/\/$/, '')}/` },
              { '@type': 'ListItem', position: 2, name: t.nav.blog, item: `${site.url}${localPath(lang, '/blog')}/` },
              { '@type': 'ListItem', position: 3, name: post.title, item: url },
            ],
          },
        ],
      }} />
    </>
  );
}

export function docMetadata(lang: Lang, name: DocName): Metadata {
  const { title, description } = getDoc(lang, name);
  return pageMetadata({ lang, title, description, path: `/${name}` });
}

/** Support, legal pages and account deletion. */
export function DocPage({ lang, name }: { lang: Lang; name: DocName }) {
  const doc = getDoc(lang, name);
  const t = getDict(lang);
  const backend = site.supabaseUrl && site.supabaseAnonKey ? { url: site.supabaseUrl, anonKey: site.supabaseAnonKey } : null;
  const isLegal = name !== 'support';
  return (
    <article className="narrow">
      <header className="page-head">
        <h1>{doc.heading}</h1>
        <p className="lead"><Inline lang={lang} text={doc.lead} /></p>
        {isLegal ? <p className="meta" style={{ marginTop: 14 }}>{t.legal.updated} <time dateTime={LEGAL_UPDATED}>{formatDate(LEGAL_UPDATED, lang)}</time></p> : null}
        {isLegal && lang !== 'en' ? <p className="meta" style={{ marginTop: 6 }}>{t.legal.translation} <a href={`${basePath}/${name}/`} hrefLang="en">{t.legal.translationLink}</a></p> : null}
      </header>
      <div className="prose">
        <Markup lang={lang} text={doc.body} form={name === 'delete-account' && backend ? <DeleteForm backend={backend} t={t.deleteForm} /> : undefined} />
      </div>
    </article>
  );
}
