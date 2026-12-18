import Link from 'next/link';
import type { Post } from './types';

export const daysPerWeek: Post = {
  slug: 'how-many-days-a-week-should-you-work-out',
  title: 'How many days a week should you work out?',
  description: 'Two, three, four or more? How to choose the right number of training days for your goal and your life, with an example week for each option.',
  emoji: '📅',
  published: '2026-12-18',
  minutes: 4,
  related: ['how-to-stay-consistent-with-working-out', 'strength-training-for-beginners-women'],
  sources: [
    { label: 'Physical activity fact sheet, World Health Organization', url: 'https://www.who.int/news-room/fact-sheets/detail/physical-activity' },
    { label: 'Physical Activity Guidelines for Americans, U.S. Department of Health and Human Services', url: 'https://odphp.health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines' },
    { label: 'Resistance training frequency and muscle growth: systematic review and meta-analysis (2016)', url: 'https://pubmed.ncbi.nlm.nih.gov/27102172/' },
    { label: 'Weekly resistance training volume and muscle mass: systematic review and meta-analysis (2017)', url: 'https://pubmed.ncbi.nlm.nih.gov/27433992/' },
  ],
  body: (
    <>
      <p>For most people, two to four strength workouts a week are enough to get stronger. If you’re starting out, choose two or three. The best number is the one you can repeat next week, and the week after.</p>

      <h2>The minimum worth aiming for</h2>
      <p>Health guidelines for adults recommend two things each week:</p>
      <ul>
        <li>Strength work for all the major muscle groups on <strong>at least two days</strong></li>
        <li><strong>150 to 300 minutes</strong> of moderate activity, such as brisk walking, or 75 to 150 minutes of vigorous activity</li>
      </ul>
      <p>They also agree that some activity is better than none. If today you do zero, one workout is a real improvement.</p>

      <h2>Choose by your situation</h2>
      <div className="scroll">
        <table>
          <thead><tr><th>Days</th><th>Good if</th><th>Example week</th></tr></thead>
          <tbody>
            <tr><td><strong>2</strong></td><td>You’re starting, or your weeks are full</td><td>Full body, full body</td></tr>
            <tr><td><strong>3</strong></td><td>You want steady progress with free days</td><td>Full body three times, or lower, upper, full body</td></tr>
            <tr><td><strong>4</strong></td><td>You’ve trained for a few months and recover well</td><td>Lower, upper, lower, upper</td></tr>
            <tr><td><strong>5 to 6</strong></td><td>You’re experienced and enjoy it</td><td>Shorter sessions, with easier days such as mobility or Pilates</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Does training more build more muscle?</h2>
      <p>Up to a point. Reviews of the research link doing more weekly sets per muscle with more growth, and training a muscle twice a week did better than once. But more days mostly help because they spread those sets out. Three good workouts beat five you do tired and in a hurry.</p>

      <h2>Do you need rest days?</h2>
      <p>Yes. You get stronger while you recover, not during the set. Leave about two days before training the same muscles hard again. Resting doesn’t mean staying still: a walk or some easy mobility is fine.</p>
      <p>You may need more rest if your weights keep going down, you sleep badly or you dread every workout. Pain that doesn’t go away deserves a professional’s opinion.</p>

      <h2>What if you miss a day?</h2>
      <p>Do it tomorrow, or move on to the next one. You don’t need to make up for it with a double session. It helps to think in weeks: “three workouts this week” survives a difficult Tuesday, and “every Monday, Wednesday and Friday” often doesn’t.</p>
      <p>If that’s the hard part, read <Link href="/blog/how-to-stay-consistent-with-working-out">how to stay consistent with working out</Link>.</p>
    </>
  ),
};
