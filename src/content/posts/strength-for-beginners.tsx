import Link from 'next/link';
import type { Post } from './types';

export const strengthForBeginners: Post = {
  slug: 'strength-training-for-beginners-women',
  title: 'Strength training for beginners: a simple guide for women',
  description: 'How to start strength training as a woman: which exercises to do, how much weight to pick, how many sets and reps, and a full-body workout to begin.',
  emoji: '🏋️‍♀️',
  published: '2026-12-18',
  minutes: 5,
  related: ['how-many-days-a-week-should-you-work-out', 'progressive-overload-for-beginners'],
  sources: [
    { label: 'Physical Activity Guidelines for Americans, U.S. Department of Health and Human Services', url: 'https://odphp.health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines' },
    { label: 'Progression models in resistance training for healthy adults, American College of Sports Medicine (2009)', url: 'https://pubmed.ncbi.nlm.nih.gov/19204579/' },
    { label: 'Low- vs. high-load resistance training: systematic review and meta-analysis (2017)', url: 'https://pubmed.ncbi.nlm.nih.gov/28834797/' },
  ],
  body: (
    <>
      <p>To start strength training, do two full-body workouts a week, with five or six basic exercises and a weight you can control. That’s enough. You don’t need a complicated split, an hour and a half, or to feel destroyed the next day.</p>

      <h2>The five movements to learn first</h2>
      <p>Most exercises are a version of one of these:</p>
      <ul>
        <li><strong>Squat:</strong> bend your knees and hips, like sitting on a chair. Try a goblet squat.</li>
        <li><strong>Hinge:</strong> push your hips back with a long spine. Try a Romanian deadlift.</li>
        <li><strong>Push:</strong> move a weight away from you. Try an incline push-up or a dumbbell press.</li>
        <li><strong>Pull:</strong> bring a weight toward you. Try a dumbbell row.</li>
        <li><strong>Brace:</strong> keep your trunk steady. Try a plank or a dead bug.</li>
      </ul>

      <h2>Your first full-body workout</h2>
      <p>Warm up for five minutes: walk, then do one easy set of each movement. Rest for one to two minutes between sets.</p>
      <div className="scroll">
        <table>
          <thead><tr><th>Exercise</th><th>Sets</th><th>Reps</th></tr></thead>
          <tbody>
            <tr><td>Goblet squat</td><td>2 to 3</td><td>8 to 12</td></tr>
            <tr><td>Dumbbell row</td><td>2 to 3</td><td>8 to 12 each side</td></tr>
            <tr><td>Romanian deadlift</td><td>2 to 3</td><td>8 to 12</td></tr>
            <tr><td>Incline push-up</td><td>2 to 3</td><td>6 to 12</td></tr>
            <tr><td>Glute bridge</td><td>2 to 3</td><td>10 to 15</td></tr>
            <tr><td>Dead bug</td><td>2</td><td>6 to 10 each side</td></tr>
          </tbody>
        </table>
      </div>
      <p>Do it twice a week with at least one day in between. U.S. guidelines recommend that adults work all the major muscle groups on two or more days a week, so this already gets you there.</p>

      <h2>How to choose your weight</h2>
      <p>Pick one that lets you finish the set with good form, feeling that you could do about two or three more reps. If you could do ten more, it’s too light. If your form falls apart, it’s too heavy.</p>
      <p>You don’t have to lift very heavy to build muscle. Research comparing lighter and heavier loads found similar muscle growth when sets were taken close to the limit, while heavier loads were better for maximum strength.</p>

      <h2>Will lifting make me bulky?</h2>
      <p>Not by accident. Building a lot of muscle usually takes years of hard training and eating for that purpose. What you’ll probably notice first is that everyday things feel easier, because early strength gains come largely from your body learning the movement.</p>

      <h2>What to expect in the first month</h2>
      <ul>
        <li><strong>Some soreness,</strong> mostly a day or two after. It usually fades as you get used to training. Sharp pain isn’t soreness: stop.</li>
        <li><strong>Quick improvements.</strong> Write down your weights and reps so you can see them.</li>
        <li><strong>Days you don’t feel like it.</strong> A shorter workout still counts.</li>
      </ul>

      <h2>What comes next</h2>
      <p>When you can do every set at the top of the rep range, add a little weight or a few reps. That’s called <Link href="/blog/progressive-overload-for-beginners">progressive overload</Link>, and it’s what keeps you getting stronger. If you train at home, start with this <Link href="/blog/glute-workout-at-home">glute workout</Link>.</p>
    </>
  ),
};
