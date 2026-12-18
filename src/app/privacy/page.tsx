import Link from 'next/link';
import { LegalPage, SupportEmail, Value } from '@/components/ui';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

// This text describes what the app and its backend really do. When they change, update it and LEGAL_UPDATED.

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description: 'What information the CREATE app collects, why, who processes it, how long it’s kept, and how to access or delete it.',
  path: '/privacy',
});

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" lead="What we collect in the CREATE app and on this website, why, and how you stay in control.">
      <div className="callout">
        <ul>
          <li>We don’t sell your personal information or show you third-party ads.</li>
          <li>Your progress photos and measurements are private to your account.</li>
          <li>We never send health answers, allergies, measurements or photos to our analytics.</li>
          <li>You can <Link href="/delete-account">delete your account</Link> whenever you want.</li>
        </ul>
      </div>

      <h2>Who we are</h2>
      <p>CREATE is operated by <Value of={site.legalEntity} name="legal entity" />, <Value of={site.legalAddress} name="address" /> (“CREATE”, “we”). We’re responsible for the information described here. Contact: <SupportEmail subject="Privacy" />.</p>

      <h2>What we collect and why</h2>
      <div className="scroll">
        <table>
          <thead><tr><th>Information</th><th>Why we use it</th></tr></thead>
          <tbody>
            <tr><td><strong>Account:</strong> email, first name, sign-in method (email, Apple or Google), optional profile photo, time zone and language</td><td>Create and protect your account, and show dates correctly</td></tr>
            <tr><td><strong>Quiz:</strong> goal, experience, schedule, place, equipment and preferences. Optionally, health considerations (injury or pain, pregnancy or postpartum, a medical condition), movements to avoid and notes</td><td>Build a suitable plan, and ask you to check with a professional first when needed</td></tr>
            <tr><td><strong>Training:</strong> workouts, sets, reps, weights, times, skipped exercises, how hard it felt, records and challenges</td><td>Show your progress and suggest your next steps</td></tr>
            <tr><td><strong>Weekly check-ins:</strong> how your week went, any pain you report and an optional note</td><td>Adjust your plan and keep it safe</td></tr>
            <tr><td><strong>Body:</strong> measurements and progress photos, only if you add them</td><td>Show them to you, so you can compare over time</td></tr>
            <tr><td><strong>Food and habits:</strong> dietary pattern, allergies, dislikes, meal plans, shopping lists and habits, only if you use them</td><td>Filter recipes and organize your week</td></tr>
            <tr><td><strong>Subscription:</strong> product, status, dates, store and transaction number</td><td>Give you access and keep accounting records. Apple or Google takes the payment: we never receive your card number</td></tr>
            <tr><td><strong>App usage:</strong> screens and actions such as starting a workout, your non-sensitive quiz choices and basic device details, under a random account ID</td><td>Understand what works and improve the app</td></tr>
            <tr><td><strong>Messages:</strong> what you write to support</td><td>Answer you</td></tr>
          </tbody>
        </table>
      </div>
      <p>Some of this can be considered health information. Our <Link href="/health-data">Consumer Health Data Privacy Policy</Link> explains it in more detail.</p>

      <h2>Permissions on your phone</h2>
      <ul>
        <li><strong>Camera and photos:</strong> only when you add a progress photo or profile picture.</li>
        <li><strong>Notifications:</strong> only if you turn on reminders. They’re scheduled on your own phone.</li>
      </ul>
      <p>You can change them in your phone’s settings. We don’t ask for your location, contacts or microphone, and we don’t track you across other companies’ apps or websites.</p>

      <h2>Who processes it</h2>
      <p>We share only what each of these providers needs to run the app:</p>
      <ul>
        <li><a href="https://supabase.com/privacy">Supabase</a>: accounts, database and private file storage</li>
        <li><a href="https://www.revenuecat.com/privacy">RevenueCat</a>: subscription status, with your random account ID</li>
        <li><strong>Apple and Google:</strong> payments, app distribution and sign-in, if you choose it</li>
        <li><a href="https://posthog.com/privacy">PostHog</a>: app usage analytics, with your random account ID and never your name or email</li>
        <li><a href="https://expo.dev/privacy">Expo</a>: app updates</li>
        <li><strong>Video, email and web hosting providers:</strong> to deliver workout videos, account emails and this website. They receive technical data such as your IP address</li>
      </ul>
      <p>We may also share information if the law requires it, to protect someone’s safety or our rights, or if the business is transferred. In that case this policy would keep protecting what you already gave us until you’re told otherwise.</p>

      <h2>How long we keep it</h2>
      <p>We keep your information while your account exists. When you delete your account, we delete your profile, plans, logs, check-ins, measurements and photos. These may remain:</p>
      <ul>
        <li>Billing events needed for accounting, no longer linked to a profile but with a random account ID and transaction number</li>
        <li>Records under that ID at RevenueCat and PostHog. Write to us and we’ll have them deleted, unless the law requires us to keep them</li>
        <li>Security backups, until they expire</li>
      </ul>

      <h2>Your choices and rights</h2>
      <ul>
        <li><strong>Correct:</strong> edit your profile, goals and preferences in the app.</li>
        <li><strong>Delete:</strong> remove photos and measurements in the app, or <Link href="/delete-account">delete your whole account</Link>.</li>
        <li><strong>Access or copy:</strong> ask us by email.</li>
        <li><strong>Object, restrict or withdraw consent:</strong> ask us by email. Optional information isn’t needed to use CREATE.</li>
      </ul>
      <p>Depending on where you live, such as California, Washington, the European Union or the United Kingdom, the law may give you some of these rights and others. We’ll never treat you differently for using them. Write to <SupportEmail subject="Privacy request" /> from your account’s address. We’ll confirm it’s you and answer within the time your law sets. If we say no, you can ask us to review it, and you can complain to your data protection authority or attorney general.</p>
      <p>Where the law requires a legal basis, we rely on our contract with you to run the app, on your consent for optional health information, on our legitimate interest in improving and securing CREATE, and on our legal obligations for billing records.</p>

      <h2>Security and international transfers</h2>
      <p>Information travels encrypted, and access rules keep each account’s data separate. No system is perfectly secure, so use a unique password. Our providers may process information in the United States and other countries, with the safeguards the law requires.</p>

      <h2>Children</h2>
      <p>CREATE is for people aged 18 or over. We don’t knowingly collect information from children. If you think a child has given us theirs, write to us and we’ll delete it.</p>

      <h2>This website</h2>
      <p>This site has no advertising or analytics cookies. If you delete your account here, your email and password are sent securely to our account provider only to sign you in, and this page doesn’t store them.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we’ll update the date above. If the change is important, we’ll tell you in the app or by email before it applies.</p>
    </LegalPage>
  );
}
