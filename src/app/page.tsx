import type { Metadata } from 'next';
import Link from 'next/link';
import { Emoji } from '@/components/Emoji';
import { AppCta, JsonLd, PostCard, StoreButtons } from '@/components/ui';
import { posts } from '@/content/posts';
import { shareImage } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { title: 'CREATE: workout plans for women', description: 'Training made for you: your goals, your time, your equipment.', url: '/', siteName: site.name, type: 'website', locale: 'en_US', images: [shareImage] },
  twitter: { card: 'summary_large_image' },
};

const FEATURES = [
  { emoji: '🎯', title: 'A plan built on your answers', text: 'Glutes, strength, Pilates or a bit of everything. At home or at the gym, 2 to 6 days a week.', dark: true },
  { emoji: '💬', title: 'It listens every week', text: 'A quick check-in tells CREATE how your week felt, so your plan can adjust.' },
  { emoji: '🏆', title: 'Progress you can see', text: 'Your streak, badges and personal records, from the workouts you log.' },
  { emoji: '🥗', title: 'Recipes and shopping list', text: 'Plan your meals around how you eat and what you avoid.' },
  { emoji: '🔒', title: 'Your photos stay yours', text: 'Progress photos and measurements are private to your account.' },
];

const FAQ = [
  { q: 'Do I need a gym?', a: 'No. Tell CREATE where you train and what equipment you have, even if it’s only your body weight.' },
  { q: 'I’ve never trained before. Is it for me?', a: 'Yes. Choose “Beginner” in the quiz and your plan takes it into account. Every exercise comes with its sets, reps and rest.' },
  { q: 'How much does it cost?', a: 'CREATE is a subscription. You see the exact price, and any free trial available to you, before you confirm in the App Store or Google Play.' },
  { q: 'Can I cancel whenever I want?', a: 'Yes, from your App Store or Google Play subscriptions. You keep access until the end of the period you paid for.' },
];

export default function Home() {
  return (
    <>
      <div className="wrap hero" id="download">
        <div className="pitch">
          <p className="byline">CREATE {site.byline}</p>
          <h1>Training made for you. Finally.</h1>
          <p className="lead">The workout app for women who want a plan that fits their goals, their schedule and the equipment they actually have.</p>
        </div>
        <div className="stage"><Phone /></div>
        <div className="get">
          <StoreButtons />
          <p className="note">Subscription app for iPhone and Android.</p>
        </div>
      </div>

      <section className="band white">
        <div className="wrap">
          <h2>Less guessing. More training.</h2>
          <div className="features">
            {FEATURES.map((f) => (
              <div key={f.title} className={f.dark ? 'feature dark' : 'feature'}>
                <span className="e"><Emoji e={f.emoji} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>From your answers to your first workout</h2>
          <ol className="steps">
            <li><h3>Take the quiz</h3><p>Your goal, your experience, your days and your equipment.</p></li>
            <li><h3>Meet your plan</h3><p>See your first week before you start your membership.</p></li>
            <li><h3>Press start</h3><p>Follow each exercise, log your sets and watch it add up.</p></li>
          </ol>
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <h2>Learn to train with confidence</h2>
          <div className="posts">{posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}</div>
          <p style={{ marginTop: 28 }}><Link href="/blog">See every article</Link></p>
        </div>
      </section>

      <section className="band">
        <div className="narrow">
          <h2 style={{ marginBottom: 28 }}>Good to know</h2>
          {FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </section>

      <div className="wrap" style={{ paddingBottom: 80 }}><AppCta title="Your first week is waiting" /></div>

      {site.appStoreUrl || site.playStoreUrl ? (
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'MobileApplication',
          name: site.name,
          applicationCategory: 'HealthApplication',
          operatingSystem: [site.appStoreUrl && 'iOS', site.playStoreUrl && 'Android'].filter(Boolean).join(', '),
          url: site.url,
          installUrl: site.appStoreUrl ?? site.playStoreUrl,
          publisher: { '@id': `${site.url}/#org` },
        }} />
      ) : null}
    </>
  );
}

/** Illustration of the app's Train tab. Replace it with a real screenshot once the content is final. */
function Phone() {
  return (
    <div className="phone" role="img" aria-label="Illustration of the CREATE app: today’s workout, this week’s progress and a weekly streak">
      <b className="hi">Hi there <Emoji e="👋" /></b>
      <div className="today">
        <span>Today · 45 min</span>
        <b>Glutes &amp; legs <Emoji e="🍑" /></b>
        <span>6 exercises · dumbbells</span>
        <span className="go">▶︎ Start workout</span>
      </div>
      <div className="card">
        <b>This week: 2 of 4</b>
        <div className="week">{['✓', '✓', '3', '4'].map((d, i) => <i key={i} className={i < 2 ? 'on' : undefined}>{d}</i>)}</div>
      </div>
      <div className="two">
        <div className="card"><span className="big"><Emoji e="🔥" /></span><b>3 weeks</b></div>
        <div className="card"><span className="big"><Emoji e="🏆" /></span><b>New record</b></div>
      </div>
      <div className="tabs"><span><Emoji e="🏋️‍♀️" /></span><span><Emoji e="📈" /></span><span><Emoji e="🎯" /></span><span><Emoji e="🥗" /></span><span><Emoji e="👤" /></span></div>
    </div>
  );
}
