import Link from 'next/link';
import { Emoji } from '@/components/Emoji';
import type { Post } from './types';

export const progressiveOverload: Post = {
  slug: 'progressive-overload-for-beginners',
  title: 'Progressive overload: how to keep getting stronger',
  description: 'What progressive overload means, five ways to apply it, when to add weight, and what to do when you get stuck. With a simple four-week example.',
  emoji: '📈',
  published: '2026-12-18',
  minutes: 4,
  related: ['strength-training-for-beginners-women', 'glute-workout-at-home'],
  sources: [
    { label: 'Progression models in resistance training for healthy adults, American College of Sports Medicine (2009)', url: 'https://pubmed.ncbi.nlm.nih.gov/19204579/' },
    { label: 'Longer rest periods, strength and muscle growth in trained men (2016)', url: 'https://pubmed.ncbi.nlm.nih.gov/26605807/' },
    { label: 'Position stand on protein and exercise, International Society of Sports Nutrition (2017)', url: 'https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0177-8' },
  ],
  body: (
    <>
      <p>Progressive overload means asking your body for a little more over time. If you always lift the same weight for the same reps, your body has no reason to change. A small increase, repeated for months, is what makes you stronger.</p>

      <h2>Five ways to progress</h2>
      <ol>
        <li><strong>More reps</strong> with the same weight</li>
        <li><strong>More weight</strong> for the same reps</li>
        <li><strong>More sets</strong>, if you recover well</li>
        <li><strong>Better form:</strong> a fuller range or a slower descent</li>
        <li><strong>A harder version</strong> of the exercise, such as one leg at a time</li>
      </ol>
      <p>Change one at a time. That way you know what’s working.</p>

      <h2>When to add weight</h2>
      <p>The easiest method uses a rep range. Say your plan has 3 sets of 8 to 12:</p>
      <ul>
        <li>Keep the weight until you can do <strong>12 reps in every set</strong> with good form.</li>
        <li>Next time, use the next weight up. You’ll probably drop back to 8 or 9 reps.</li>
        <li>Build up to 12 again.</li>
      </ul>
      <div className="scroll">
        <table>
          <thead><tr><th>Goblet squat</th><th>Weight</th><th>Reps</th></tr></thead>
          <tbody>
            <tr><td>Week 1</td><td>20 lb</td><td>10, 9, 8</td></tr>
            <tr><td>Week 2</td><td>20 lb</td><td>12, 11, 10</td></tr>
            <tr><td>Week 3</td><td>20 lb</td><td>12, 12, 12 <Emoji e="✅" label="done" /></td></tr>
            <tr><td>Week 4</td><td>25 lb</td><td>9, 8, 8</td></tr>
          </tbody>
        </table>
      </div>
      <p>Week 4 has fewer reps and it’s still progress: the weight went up.</p>

      <h2>How much weight to add</h2>
      <p>The smallest jump you have. The American College of Sports Medicine suggests increases of 2% to 10% once you can do one or two reps more than planned. With light dumbbells, the next pair can be a much bigger jump than that. In that case, add reps first.</p>

      <h2>If you’re stuck</h2>
      <p>You won’t improve at every workout, and the longer you’ve been training, the slower it goes. Before changing your whole routine, check these:</p>
      <ul>
        <li><strong>Rest between sets.</strong> In one study of trained men, resting three minutes gave better results than resting one. Give your big exercises at least two.</li>
        <li><strong>Sleep and food.</strong> Training is only half of it. For people who exercise, sports nutrition experts consider 1.4 to 2.0 grams of protein per kilo of body weight a day enough for most.</li>
        <li><strong>Accumulated tiredness.</strong> An easier week, with fewer sets or lighter weights, can help.</li>
        <li><strong>Your notes.</strong> Without writing it down, it’s hard to know whether you’re stuck.</li>
      </ul>

      <h2>When not to push</h2>
      <p>Don’t add weight if you lose control of the movement, if something hurts, or after a bad night. Repeating last week’s numbers is fine. If you have a kidney condition or any other medical condition, talk to your doctor before eating much more protein.</p>
      <p>New to all this? Start with our <Link href="/blog/strength-training-for-beginners-women">guide to strength training for beginners</Link>.</p>
    </>
  ),
};
