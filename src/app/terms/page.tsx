import Link from 'next/link';
import { LegalPage, SupportEmail, Value } from '@/components/ui';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Terms of Use',
  description: 'The terms for using the CREATE app: health and safety, subscriptions, free trials, cancellation, your content and your account.',
  path: '/terms',
});

export default function Terms() {
  return (
    <LegalPage title="Terms of Use" lead="The agreement between you and CREATE when you use the app or this website.">
      <p>CREATE is operated by <Value of={site.legalEntity} name="legal entity" />, <Value of={site.legalAddress} name="address" /> (“CREATE”, “we”). By creating an account or using the app, you accept these terms and our <Link href="/privacy">Privacy Policy</Link>. If you don’t agree, please don’t use CREATE.</p>

      <h2>1. Your health comes first</h2>
      <div className="callout">
        <p><strong>CREATE offers general fitness and nutrition information. It isn’t medical advice, diagnosis or treatment, and it doesn’t replace a professional.</strong></p>
      </div>
      <ul>
        <li>Talk to a doctor before you start if you have an injury, pain or a medical condition, if you’re pregnant or postpartum, or if you haven’t exercised in a long time.</li>
        <li>Stop right away if you feel pain, dizziness, chest discomfort or shortness of breath that isn’t normal for you, and get medical help.</li>
        <li>Train in a safe space, with equipment in good condition and weights you can control. Exercise always carries some risk of injury.</li>
        <li>Recipe filters depend on the information entered. If you have an allergy, always check every ingredient and label yourself.</li>
      </ul>

      <h2>2. Who can use CREATE</h2>
      <p>You must be at least 18 and able to enter into a contract. Keep your details accurate and your password private. You’re responsible for what happens in your account. Tell us if you think someone else is using it.</p>

      <h2>3. Subscription</h2>
      <p>CREATE is a paid subscription bought through the Apple App Store or Google Play.</p>
      <ul>
        <li><strong>Price and period:</strong> you see both before you confirm. Your store charges your account when you confirm the purchase, or when the free trial ends.</li>
        <li><strong>Automatic renewal:</strong> your subscription renews for the same period and at the current price, unless you cancel at least 24 hours before the current period ends.</li>
        <li><strong>Free trials:</strong> if one is offered to you, the purchase screen shows its length. If you don’t cancel at least 24 hours before it ends, it becomes a paid subscription. Trials are for new subscribers, and the store decides who is eligible.</li>
        <li><strong>Canceling:</strong> cancel in your <a href="https://support.apple.com/en-us/118428">App Store</a> or <a href="https://support.google.com/googleplay/answer/7018481">Google Play</a> subscriptions. You keep access until the paid period ends. <strong>Deleting the app or your CREATE account doesn’t cancel your subscription.</strong></li>
        <li><strong>Refunds:</strong> Apple and Google handle them under their policies. This doesn’t limit any refund or withdrawal right the law gives you.</li>
        <li><strong>Price changes:</strong> you’ll be told in advance, and your store will ask for your agreement when required.</li>
      </ul>

      <h2>4. Using the app</h2>
      <p>We give you a personal, non-exclusive, non-transferable license to use CREATE while you follow these terms. You agree not to:</p>
      <ul>
        <li>Share your account, or copy, record, resell or publish our workouts, videos, recipes or other content</li>
        <li>Get around payment or access controls, or reverse engineer the app, except where the law allows it</li>
        <li>Upload anything illegal, or a photo of another person</li>
        <li>Disrupt the service or try to access other people’s data</li>
      </ul>
      <p>The CREATE name, design and content belong to us or to those who license them to us.</p>

      <h2>5. Your content</h2>
      <p>Your photos, notes and logs are yours. You only allow us to store and process them to provide the app to you. We don’t publish them or use them in marketing without your separate, written permission.</p>

      <h2>6. Changes and interruptions</h2>
      <p>We may improve, change or retire parts of CREATE. We try to keep it available, but there can be interruptions. Results depend on many personal factors, so we don’t promise any particular one.</p>

      <h2>7. Ending your account</h2>
      <p>You can <Link href="/delete-account">delete your account</Link> at any time. We may suspend or close an account that seriously or repeatedly breaks these terms, and we’ll tell you when we reasonably can.</p>

      <h2>8. Warranties and liability</h2>
      <p>To the extent the law allows, CREATE is provided “as is” and “as available”, without implied warranties of merchantability, fitness for a particular purpose or non-infringement.</p>
      <p>To the extent the law allows, we aren’t liable for indirect or consequential losses, and our total liability for claims about CREATE is limited to what you paid for it in the 12 months before the claim. Nothing here limits liability that can’t be limited by law, or your rights as a consumer.</p>

      <h2>9. Apple and Google</h2>
      <p>These terms are between you and us, not with Apple or Google. If you got CREATE from the App Store:</p>
      <ul>
        <li>Your license is for Apple devices you own or control, under the App Store’s Usage Rules, including Family Sharing where it’s available.</li>
        <li>We, not Apple, are responsible for the app, its maintenance and support, and any claims about it, including product liability, legal compliance, consumer protection, privacy and intellectual property.</li>
        <li>If the app fails to meet an applicable warranty, you can tell Apple and it will refund the purchase price, if any. Apple has no other warranty obligation, to the extent the law allows.</li>
        <li>You confirm you’re not in a country under a U.S. Government embargo or on a U.S. Government list of prohibited or restricted parties.</li>
        <li>Apple and its subsidiaries are third-party beneficiaries of these terms and can enforce them against you.</li>
      </ul>

      <h2>10. Law and disputes</h2>
      <p>These terms are governed by the laws of <Value of={site.governingLaw} name="governing law" />, without affecting mandatory consumer protections where you live. Please write to us first, so we can try to solve the problem together.</p>

      <h2>11. Changes to these terms</h2>
      <p>If we make an important change, we’ll tell you in the app or by email before it applies. If you don’t agree, you can cancel and stop using CREATE. If a court finds one part invalid, the rest still applies.</p>

      <h2>Contact</h2>
      <p><Value of={site.legalEntity} name="legal entity" />, <Value of={site.legalAddress} name="address" />. Email: <SupportEmail subject="Terms of Use" />.</p>
    </LegalPage>
  );
}
