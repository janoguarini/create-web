import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="narrow page-head" style={{ paddingBottom: 120 }}>
      <h1>This page isn’t here</h1>
      <p className="lead">The address may have changed. Go <Link href="/">home</Link>, read the <Link href="/blog">blog</Link> or get <Link href="/support">support</Link>.</p>
    </div>
  );
}
