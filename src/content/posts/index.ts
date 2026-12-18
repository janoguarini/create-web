import { consistency } from './consistency';
import { daysPerWeek } from './days-per-week';
import { glutesAtHome } from './glutes-at-home';
import { pilatesVsStrength } from './pilates-vs-strength';
import { progressiveOverload } from './progressive-overload';
import { strengthForBeginners } from './strength-for-beginners';
import type { Post } from './types';

/** Every article, in the order the blog shows them. The sitemap and the cards read this list. */
export const posts: Post[] = [strengthForBeginners, glutesAtHome, daysPerWeek, pilatesVsStrength, progressiveOverload, consistency];

export const findPost = (slug: string) => posts.find((p) => p.slug === slug);
