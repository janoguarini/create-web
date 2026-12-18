import { PostCard } from '@/components/ui';
import { posts } from '@/content/posts';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Blog: workouts and strength training for women',
  description: 'Clear, practical guides to strength training, glute workouts, Pilates and staying consistent, written for women who want to train with confidence.',
  path: '/blog',
});

export default function Blog() {
  return (
    <div className="wrap" style={{ paddingBottom: 80 }}>
      <header className="page-head">
        <h1>Train with confidence</h1>
        <p className="lead">Clear answers about strength, Pilates and building a routine that lasts.</p>
      </header>
      <div className="posts">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
    </div>
  );
}
