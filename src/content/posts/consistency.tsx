import Link from 'next/link';
import type { Post } from './types';

export const consistency: Post = {
  slug: 'how-to-stay-consistent-with-working-out',
  title: 'How to stay consistent with working out (without relying on motivation)',
  description: 'Seven practical ways to keep working out when life gets busy: smaller goals, weekly targets, a plan B workout and how to come back after a break.',
  emoji: '🔥',
  published: '2026-12-18',
  minutes: 4,
  related: ['how-many-days-a-week-should-you-work-out', 'strength-training-for-beginners-women'],
  sources: [
    { label: 'Physical activity fact sheet, World Health Organization', url: 'https://www.who.int/news-room/fact-sheets/detail/physical-activity' },
  ],
  body: (
    <>
      <p>To stay consistent, make the plan small enough for your worst week, not your best one. Motivation comes and goes. What lasts is a routine that doesn’t need much of it.</p>

      <h2>1. Set a goal for the week, not for each day</h2>
      <p>“Three workouts this week” leaves room for a meeting that runs late or a child with a fever. “Monday, Wednesday and Friday at 7” can feel like failure by Monday night. Both give you three workouts, and only one forgives you.</p>

      <h2>2. Start with fewer days than you think</h2>
      <p>If you feel you could train five days, plan three. Finishing what you planned feels good, and you can always add another. Not sure how many? Here’s <Link href="/blog/how-many-days-a-week-should-you-work-out">how to choose your training days</Link>.</p>

      <h2>3. Have a plan B of ten minutes</h2>
      <p>Decide now what you’ll do on a bad day. For example, two rounds of:</p>
      <ul>
        <li>10 squats</li>
        <li>10 glute bridges</li>
        <li>8 incline push-ups</li>
        <li>A 20-second plank</li>
      </ul>
      <p>It won’t be your best workout. It keeps the habit alive, and the World Health Organization is clear that some physical activity is better than none.</p>

      <h2>4. Decide before the moment arrives</h2>
      <p>Choose the when, the where and the workout the day before. Leave your clothes out. If you have to make five decisions before starting, you give yourself five chances to say no.</p>

      <h2>5. Connect it to something you already do</h2>
      <p>After dropping the kids off. Before your evening shower. When you close your laptop. An existing habit reminds you better than good intentions.</p>

      <h2>6. Write down what you did</h2>
      <p>Changes in the mirror are slow and easy to miss. “Last month I did 6 push-ups and today I did 9” is clear. Log your weights and reps, and look back once a month.</p>

      <h2>7. Choose something you don’t hate</h2>
      <p>You don’t need to run if you can’t stand running. Strength, <Link href="/blog/pilates-vs-strength-training">Pilates</Link>, dancing and long walks all count. The workout you repeat beats the perfect one you avoid.</p>

      <h2>How to come back after a break</h2>
      <p>Everyone stops at some point: a trip, the flu, a month that was simply too much. You haven’t lost everything.</p>
      <ul>
        <li>Do the next workout, not all the ones you missed.</li>
        <li>In the first week back, use lighter weights and do one set less.</li>
        <li>If you were ill or injured, ask your doctor when it’s safe to return.</li>
      </ul>
      <p>Being consistent isn’t never stopping. It’s starting again sooner each time.</p>
    </>
  ),
};
