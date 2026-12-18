import type { ReactNode } from 'react';

export interface Post {
  /** The address: /blog/<slug>. Never change it once the article is published. */
  slug: string;
  title: string;
  /** Shown on the card and in search results. 110 to 160 characters. */
  description: string;
  emoji: string;
  /** YYYY-MM-DD */
  published: string;
  updated?: string;
  minutes: number;
  sources: { label: string; url: string }[];
  /** Slugs of two articles to read next. */
  related: [string, string];
  body: ReactNode;
}
