import Link from 'next/link';
import type { Post } from './types';

export const glutesAtHome: Post = {
  slug: 'glute-workout-at-home',
  title: 'Glute workout at home: 6 exercises that work',
  description: 'A 30-minute glute workout to do at home with dumbbells, a band or just your body weight. Six exercises with sets, reps and tips to feel them working.',
  emoji: '🍑',
  published: '2026-12-18',
  minutes: 4,
  related: ['progressive-overload-for-beginners', 'strength-training-for-beginners-women'],
  sources: [
    { label: 'Low- vs. high-load resistance training: systematic review and meta-analysis (2017)', url: 'https://pubmed.ncbi.nlm.nih.gov/28834797/' },
    { label: 'Weekly resistance training volume and muscle mass: systematic review and meta-analysis (2017)', url: 'https://pubmed.ncbi.nlm.nih.gov/27433992/' },
  ],
  body: (
    <>
      <p>You can train your glutes well at home. What matters is that the last reps of each set are hard, and that you make the workout a little more demanding over time. A pair of dumbbells or a band helps, but you can start with nothing.</p>

      <h2>The workout</h2>
      <p>It takes about 30 minutes. Rest for one to two minutes between sets.</p>
      <div className="scroll">
        <table>
          <thead><tr><th>Exercise</th><th>Sets</th><th>Reps</th></tr></thead>
          <tbody>
            <tr><td>1. Hip thrust on the sofa</td><td>3</td><td>10 to 15</td></tr>
            <tr><td>2. Bulgarian split squat</td><td>3</td><td>8 to 12 each side</td></tr>
            <tr><td>3. Romanian deadlift</td><td>3</td><td>8 to 12</td></tr>
            <tr><td>4. Step-up</td><td>2</td><td>10 to 12 each side</td></tr>
            <tr><td>5. Side-lying leg raise</td><td>2</td><td>15 to 20 each side</td></tr>
            <tr><td>6. Single-leg glute bridge</td><td>2</td><td>8 to 15 each side</td></tr>
          </tbody>
        </table>
      </div>

      <h2>How to do each one</h2>
      <h3>1. Hip thrust on the sofa</h3>
      <p>Rest your upper back on the edge of a sofa that doesn’t move. Put your feet flat, push through your heels and lift your hips until your body is level from shoulders to knees. Keep your ribs down and avoid arching your lower back.</p>
      <h3>2. Bulgarian split squat</h3>
      <p>Place your back foot on a low chair and lower straight down. Leaning your chest slightly forward puts more of the work on your glutes. Hold on to a wall if your balance gives out before your legs do.</p>
      <h3>3. Romanian deadlift</h3>
      <p>Stand tall with a weight in your hands, soften your knees and push your hips back as if closing a door with them. Stop when you feel a stretch in the back of your thighs, then stand up.</p>
      <h3>4. Step-up</h3>
      <p>Use a sturdy step. Push with the leg that’s on top and try not to bounce off the floor.</p>
      <h3>5. Side-lying leg raise</h3>
      <p>Lie on your side with your hips stacked. Lift your top leg slightly behind you, with your toes pointing forward. Slow is better.</p>
      <h3>6. Single-leg glute bridge</h3>
      <p>Lie on your back, lift one foot and raise your hips with the other leg. Keep both hips level.</p>

      <h2>No weights? Make it harder anyway</h2>
      <ul>
        <li>Lower for three seconds and pause for one second at the hardest point.</li>
        <li>Work one leg at a time.</li>
        <li>Add reps, or use a backpack with books.</li>
      </ul>
      <p>Studies have found that lighter loads can build muscle about as well as heavier ones when sets get close to the limit. If you finish a set and could do 15 more, it’s time for a harder version.</p>

      <h2>How often should you train glutes?</h2>
      <p>Two or three times a week is a good place to start, with a day in between. Weekly sets tend to matter more than doing it all at once: this workout has 15 working sets, so begin with one or two rounds of it per week and see how you recover. Read <Link href="/blog/how-many-days-a-week-should-you-work-out">how many days a week you should work out</Link> to fit it into your schedule.</p>

      <h2>“I only feel it in my thighs”</h2>
      <p>It’s common. Try moving your feet a little further forward in the hip thrust, leaning slightly forward in split squats, and pausing at the top of each bridge. And don’t worry if a split squat still burns in your thighs: they’re supposed to work too.</p>
    </>
  ),
};
