import Link from 'next/link';
import { LegalPage, SupportEmail, Value } from '@/components/ui';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Consumer Health Data Privacy Policy',
  description: 'The health-related information CREATE collects, where it comes from, why it’s used, who receives it and how to exercise your rights.',
  path: '/health-data',
});

export default function HealthData() {
  return (
    <LegalPage title="Consumer Health Data Privacy Policy" lead="Some of what you tell CREATE relates to your health. This page covers only that information, including for residents of Washington and Nevada.">
      <p>It adds to our <Link href="/privacy">Privacy Policy</Link>. CREATE is operated by <Value of={site.legalEntity} name="legal entity" />.</p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Health considerations, if you share them:</strong> a current injury or pain, pregnancy or postpartum, a medical condition that affects exercise, and movements to avoid</li>
        <li><strong>Check-ins:</strong> any pain you report, how you recovered and your optional note</li>
        <li><strong>Body measurements and progress photos</strong>, if you add them</li>
        <li><strong>Food allergies and dietary pattern</strong>, if you add them</li>
        <li><strong>Training and habits:</strong> workouts, effort, records and habits you track</li>
      </ul>

      <h2>Where it comes from</h2>
      <p>From you, when you type it, add it or log it in the app. We don’t read data from Apple Health, Health Connect or wearables, and we don’t buy it from anyone.</p>

      <h2>Why we use it</h2>
      <ul>
        <li>To build and adjust your training plan, and pause it until you confirm you’ve checked with a professional when your answers call for it</li>
        <li>To filter recipes by the allergies and preferences you set</li>
        <li>To show you your own progress</li>
      </ul>
      <p>We don’t use it for advertising.</p>

      <h2>Who receives it</h2>
      <p>We don’t sell consumer health data. It’s stored with Supabase, our database and file storage provider, which processes it on our behalf. Your health considerations, notes, allergies, measurements and photos are never sent to our analytics. PostHog receives app activity, such as that a workout was completed, under a random account ID. We have no affiliates that receive it.</p>

      <h2>Your rights</h2>
      <p>You can confirm whether we have your health data, access it, get a list of who received it, withdraw your consent and have it deleted.</p>
      <ul>
        <li>Delete photos and measurements, and edit food preferences, directly in the app.</li>
        <li><Link href="/delete-account">Delete your account</Link> to remove all of it.</li>
        <li>For anything else, write to <SupportEmail subject="Consumer health data request" />.</li>
      </ul>
      <p>If we turn down your request, reply to our answer to appeal. If the appeal doesn’t resolve it, Washington residents can contact the <a href="https://www.atg.wa.gov/file-complaint">Washington State Attorney General</a>, and Nevada residents the <a href="https://ag.nv.gov/">Nevada Attorney General</a>.</p>

      <h2>Changes</h2>
      <p>We won’t collect new kinds of health data, or use it for new purposes, without telling you first and asking for your consent when the law requires it.</p>
    </LegalPage>
  );
}
