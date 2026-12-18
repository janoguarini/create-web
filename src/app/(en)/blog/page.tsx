import { blogMetadata, BlogPage } from '@/components/pages';

export const metadata = blogMetadata('en');

export default function Page() {
  return <BlogPage lang="en" />;
}
