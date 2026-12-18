import type { Metadata, Viewport } from 'next';
import { Manrope, Nunito } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { JsonLd, SupportEmail } from '@/components/ui';
import { basePath, isDraft, missingConfig, site } from '@/lib/site';
import './globals.css';

const nunito = Nunito({ subsets: ['latin'], weight: ['800', '900'], variable: '--font-nunito' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'CREATE: workout plans for women, by Clari Cremaschi', template: '%s | CREATE' },
  description: 'A women’s workout app with a training plan built around your goals, your time and your equipment. Strength, Pilates, recipes and progress in one place.',
  applicationName: site.name,
  // Nothing is indexed until the legal details are complete.
  robots: isDraft ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#FBF7F5' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${manrope.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {isDraft ? <p className="draft">Draft, not ready to publish. Missing: {missingConfig.join(', ')}.</p> : null}
        <header className="wrap header">
          <Link href="/" className="brand"><Image src={`${basePath}/create-wordmark.png`} alt="CREATE, home" width={142} height={30} priority /></Link>
          <nav aria-label="Main">
            <Link href="/blog">Blog</Link>
            <Link href="/support" className="support">Support</Link>
            <Link href="/#download" className="pill">Get the app</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <nav aria-label="Legal and support">
              <Link href="/blog">Blog</Link>
              <Link href="/support">Support</Link>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/health-data">Health Data Privacy</Link>
              <Link href="/terms">Terms of Use</Link>
              <Link href="/delete-account">Delete account</Link>
            </nav>
            <p>CREATE offers general fitness guidance, not medical advice. Talk to a qualified professional if you have pain, an injury or a medical condition, or if you are pregnant or postpartum.</p>
            <p>© {new Date().getFullYear()} {site.legalEntity ?? site.name} · <SupportEmail /></p>
          </div>
        </footer>
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'Organization', '@id': `${site.url}/#org`, name: site.name, url: `${site.url}/`, logo: `${site.url}/create-wordmark.png`, ...(site.supportEmail ? { email: site.supportEmail } : {}) },
            { '@type': 'WebSite', '@id': `${site.url}/#site`, name: site.name, url: `${site.url}/`, publisher: { '@id': `${site.url}/#org` }, inLanguage: 'en-US' },
          ],
        }} />
      </body>
    </html>
  );
}
