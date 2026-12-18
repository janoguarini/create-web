export interface PostInfo {
  /** Name of its file in content/<language>/blog, and its English address. */
  key: string;
  emoji: string;
  /** YYYY-MM-DD */
  published: string;
  updated?: string;
  minutes: number;
  /** Two articles to read next. */
  related: [string, string];
}

/** Every article, in the order the blog shows them. Its texts are in content/<language>/blog/<key>.md. */
export const POSTS: PostInfo[] = [
  { key: 'strength-training-for-beginners-women', emoji: '🏋️‍♀️', published: '2026-12-18', minutes: 5, related: ['how-many-days-a-week-should-you-work-out', 'progressive-overload-for-beginners'] },
  { key: 'glute-workout-at-home', emoji: '🍑', published: '2026-12-18', minutes: 4, related: ['progressive-overload-for-beginners', 'strength-training-for-beginners-women'] },
  { key: 'how-many-days-a-week-should-you-work-out', emoji: '📅', published: '2026-12-18', minutes: 4, related: ['how-to-stay-consistent-with-working-out', 'strength-training-for-beginners-women'] },
  { key: 'pilates-vs-strength-training', emoji: '🧘‍♀️', published: '2026-12-18', minutes: 4, related: ['how-many-days-a-week-should-you-work-out', 'glute-workout-at-home'] },
  { key: 'progressive-overload-for-beginners', emoji: '📈', published: '2026-12-18', minutes: 4, related: ['strength-training-for-beginners-women', 'glute-workout-at-home'] },
  { key: 'how-to-stay-consistent-with-working-out', emoji: '🔥', published: '2026-12-18', minutes: 4, related: ['how-many-days-a-week-should-you-work-out', 'strength-training-for-beginners-women'] },
];

export const DOCS = ['support', 'privacy', 'health-data', 'terms', 'delete-account'] as const;
export type DocName = (typeof DOCS)[number];
