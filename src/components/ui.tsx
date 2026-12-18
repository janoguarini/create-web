import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Post } from '@/content/posts/types';
import { formatDate, LEGAL_UPDATED, site } from '@/lib/site';

/** Store buttons. Without a store page yet they say "Coming soon" instead of linking nowhere. */
export function StoreButtons() {
  return (
    <div className="stores">
      <StoreButton url={site.appStoreUrl} store="App Store" live="Download on the">
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
      </StoreButton>
      <StoreButton url={site.playStoreUrl} store="Google Play" live="Get it on">
        <path d="M4 2.6v18.8a1 1 0 0 0 1.5.86l16-9.4a1 1 0 0 0 0-1.72l-16-9.4A1 1 0 0 0 4 2.6z" />
      </StoreButton>
    </div>
  );
}

function StoreButton({ url, store, live, children }: { url?: string; store: string; live: string; children: ReactNode }) {
  const inner = (
    <>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{children}</svg>
      <span><small>{url ? live : 'Coming soon to'} </small>{store}</span>
    </>
  );
  return url ? <a className="store" href={url}>{inner}</a> : <span className="store">{inner}</span>;
}

export function AppCta({ title }: { title: string }) {
  return (
    <div className="cta">
      <h2>{title}</h2>
      <StoreButtons />
    </div>
  );
}

/** An owner-provided value, visibly marked while it is missing. */
export function Value({ of, name }: { of?: string; name: string }) {
  return of ? <>{of}</> : <mark className="pending">[{name} pending]</mark>;
}

export function SupportEmail({ subject }: { subject?: string }) {
  if (!site.supportEmail) return <Value name="support email" />;
  return <a href={`mailto:${site.supportEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`}>{site.supportEmail}</a>;
}

export function LegalPage({ title, lead, children }: { title: string; lead: ReactNode; children: ReactNode }) {
  return (
    <article className="narrow">
      <header className="page-head">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <p className="meta" style={{ marginTop: 14 }}>Last updated: <time dateTime={LEGAL_UPDATED}>{formatDate(LEGAL_UPDATED)}</time></p>
      </header>
      <div className="prose">{children}</div>
    </article>
  );
}

export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="post">
      <div className="art" aria-hidden="true">{post.emoji}</div>
      <div className="txt">
        <h3>{post.title}</h3>
        <p>{post.description}</p>
        <span className="meta">{post.minutes} min read</span>
      </div>
    </Link>
  );
}

/** Structured data for search engines. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
