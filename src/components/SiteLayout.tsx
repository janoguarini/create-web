import type { Metadata, Viewport } from 'next';
import { Manrope, Nunito } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import { LanguageSelect } from '@/components/LanguageSelect';
import { JsonLd, SupportEmail } from '@/components/ui';
import { getDict } from '@/i18n';
import { LANG_INFO, LANG_KEY, type Lang, pickLanguage, TRANSLATIONS } from '@/i18n/config';
import { localPath, postSlugs } from '@/lib/content';
import { basePath, isDraft, site } from '@/lib/site';

const nunito = Nunito({ subsets: ['latin'], weight: ['800', '900'], variable: '--font-nunito' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });

export function layoutMetadata(lang: Lang): Metadata {
  const t = getDict(lang).meta;
  return {
    metadataBase: new URL(site.url),
    title: { default: t.title, template: '%s | CREATE' },
    description: t.description,
    applicationName: site.name,
    // Only the final domain is indexed, not local or github.io builds.
    robots: isDraft ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export const siteViewport: Viewport = { themeColor: '#FBF7F5' };

/** On the English home page only, sends visitors to their language before anything is drawn. */
const detectLanguage = `(function(pick){try{
var base=${JSON.stringify(basePath)};
if(location.pathname.replace(/\\/$/,'')!==base)return;
var lang=pick(localStorage.getItem(${JSON.stringify(LANG_KEY)}),navigator.languages||[navigator.language],${JSON.stringify(['en', ...TRANSLATIONS])});
if(lang!=='en')location.replace(base+'/'+lang+'/'+location.search+location.hash);
}catch(e){}})(${pickLanguage.toString()})`;

export function SiteLayout({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = getDict(lang);
  const to = (path: string) => localPath(lang, path);
  return (
    <html lang={LANG_INFO[lang].tag} className={`${nunito.variable} ${manrope.variable}`}>
      {lang === 'en' ? <head><script dangerouslySetInnerHTML={{ __html: detectLanguage }} /></head> : null}
      <body>
        <a href="#main" className="skip">{t.nav.skip}</a>
        <header className="wrap header">
          <Link href={to('/')} className="brand"><Image src={`${basePath}/create-wordmark.png`} alt={t.nav.home} width={142} height={30} priority /></Link>
          <nav aria-label={t.nav.main}>
            <Link href={to('/blog')} className="blog">{t.nav.blog}</Link>
            <Link href={to('/support')} className="support">{t.nav.support}</Link>
            <LanguageSelect lang={lang} label={t.nav.language} slugs={postSlugs()} basePath={basePath} />
            <Link href={`${to('/')}#download`} className="pill">{t.nav.get}</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <nav aria-label={t.footer.label}>
              <Link href={to('/blog')}>{t.nav.blog}</Link>
              <Link href={to('/support')}>{t.nav.support}</Link>
              <Link href={to('/privacy')}>{t.footer.privacy}</Link>
              <Link href={to('/health-data')}>{t.footer.healthData}</Link>
              <Link href={to('/terms')}>{t.footer.terms}</Link>
              <Link href={to('/delete-account')}>{t.footer.deleteAccount}</Link>
            </nav>
            <p>{t.footer.disclaimer}</p>
            <p>© {new Date().getFullYear()} {site.legalEntity} · <SupportEmail /></p>
          </div>
        </footer>
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'Organization', '@id': `${site.url}/#org`, name: site.name, url: `${site.url}/`, logo: `${site.url}/create-wordmark.png`, email: site.supportEmail },
            { '@type': 'WebSite', '@id': `${site.url}/#site`, name: site.name, url: `${site.url}/`, publisher: { '@id': `${site.url}/#org` }, inLanguage: LANG_INFO[lang].tag },
          ],
        }} />
      </body>
    </html>
  );
}
