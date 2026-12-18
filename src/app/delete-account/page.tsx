import Link from 'next/link';
import { Emoji } from '@/components/Emoji';
import { LegalPage, SupportEmail } from '@/components/ui';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { DeleteForm } from './DeleteForm';

export const metadata = pageMetadata({
  title: 'Delete your CREATE account',
  description: 'How to permanently delete your CREATE account and data, in the app, on this page or by email, and what happens to your information.',
  path: '/delete-account',
});

export default function DeleteAccountPage() {
  const backend = site.supabaseUrl && site.supabaseAnonKey ? { url: site.supabaseUrl, anonKey: site.supabaseAnonKey } : null;
  return (
    <LegalPage title="Delete your CREATE account" lead="Choose the option that suits you. You don’t need the app installed.">
      <div className="callout">
        <p><strong><Emoji e="💳" /> Have a subscription? Cancel it first.</strong> Deleting your account doesn’t cancel it, because Apple or Google handles the payment. <a href="https://support.apple.com/en-us/118428">Cancel on the App Store</a> or <a href="https://support.google.com/googleplay/answer/7018481">cancel on Google Play</a>.</p>
      </div>

      {backend ? (
        <section className="panel" aria-labelledby="here">
          <h2 id="here">Delete it here</h2>
          <p>For accounts created with an email and password. It takes effect immediately.</p>
          <DeleteForm backend={backend} />
        </section>
      ) : null}

      <section className="panel" aria-labelledby="app">
        <h2 id="app">Delete it in the app</h2>
        <p>For every account. If you joined with Apple, use your iPhone: Apple asks you to confirm.</p>
        <ol>
          <li>Open CREATE and go to <strong>Profile</strong>, then <strong>All settings</strong>.</li>
          <li>Tap <strong>Delete account</strong>.</li>
          <li>Type DELETE and confirm. It takes effect immediately.</li>
        </ol>
      </section>

      <section className="panel" aria-labelledby="email">
        <h2 id="email">Ask us by email</h2>
        <p>Write to <SupportEmail subject="Delete my CREATE account" /> from the address of your account, with the subject “Delete my CREATE account”. We may ask you to confirm it’s you. You can also ask us to delete only some of your data and keep your account.</p>
      </section>

      <h2>What is deleted</h2>
      <ul>
        <li>Your profile, email, sign-in details and profile photo</li>
        <li>Quiz answers, plans, workouts, records and badges</li>
        <li>Measurements and progress photos</li>
        <li>Check-ins and their notes</li>
        <li>Food preferences, allergies, meal plans, shopping lists and habits</li>
        <li>Challenges and recommendations</li>
      </ul>

      <h2>What may remain</h2>
      <ul>
        <li><strong>Billing events</strong>, kept for accounting. They’re no longer linked to a profile, but they can contain a random account ID and the store’s transaction number. They don’t include your card.</li>
        <li><strong>Subscription and usage records at our providers</strong> (RevenueCat and PostHog), under the same random ID. Ask us by email and we’ll have them deleted, unless the law requires us to keep them.</li>
        <li><strong>Security backups</strong>, until they expire.</li>
        <li><strong>Your purchase history</strong> with Apple or Google, which they keep under their own policies.</li>
      </ul>
      <p>More details in our <Link href="/privacy">Privacy Policy</Link>.</p>
    </LegalPage>
  );
}
