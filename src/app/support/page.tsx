import Link from 'next/link';
import { SupportEmail } from '@/components/ui';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Support',
  description: 'Get help with CREATE: subscriptions, refunds, restoring a purchase, signing in, your data and deleting your account.',
  path: '/support',
});

export default function Support() {
  return (
    <div className="narrow">
      <header className="page-head">
        <h1>How can we help?</h1>
        <p className="lead">Write to <SupportEmail subject="Help with CREATE" />. Tell us your phone model and what happened, and never send us your password.</p>
      </header>
      <div className="prose">
        <h2>Subscription</h2>
        <details><summary>How do I cancel?</summary><p>On iPhone, open Settings, tap your name, then Subscriptions. <a href="https://support.apple.com/en-us/118428">See Apple’s steps</a>. On Android, open Google Play, tap your profile, then Payments &amp; subscriptions. <a href="https://support.google.com/googleplay/answer/7018481">See Google’s steps</a>. You keep access until the end of the period you paid for.</p></details>
        <details><summary>How do I get a refund?</summary><p>Apple and Google process every payment and handle refund requests. For the App Store, use <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. For Google Play, request it from your order history.</p></details>
        <details><summary>I paid but the app is locked</summary><p>Check that you’re signed in to the same CREATE account and the same store account you paid with. Then, on the membership screen, tap “Restore purchases”.</p></details>
        <h2>Your account</h2>
        <details><summary>I can’t sign in</summary><p>Use the same option you joined with: Apple, Google or email. If it was email, tap “Forgot your password?” on the sign-in screen.</p></details>
        <details><summary>How do I delete my account?</summary><p>In the app, go to Profile, All settings, Delete account. You can also do it from <Link href="/delete-account">this page</Link>, without the app.</p></details>
        <details><summary>Who can see my photos?</summary><p>Your progress photos are stored in a private space, and only your account can open them in the app. Read our <Link href="/privacy">Privacy Policy</Link>.</p></details>
        <h2>Training safely</h2>
        <p>CREATE offers general fitness guidance, not medical advice. If something hurts, stop and talk to a qualified professional. In an emergency, call your local emergency number.</p>
      </div>
    </div>
  );
}
