/** Public site configuration. Owner-provided values are never guessed. */
const read = (v: string | undefined) => v?.trim() || undefined;

const address = read(process.env.NEXT_PUBLIC_SITE_URL)?.replace(/\/+$/, '');

/** Files in `public` need the base path by hand; links and routes get it from Next.js. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const site = {
  name: 'CREATE',
  byline: 'by Clari Cremaschi',
  url: address ?? 'http://localhost:3002',
  supportEmail: read(process.env.NEXT_PUBLIC_SUPPORT_EMAIL) ?? 'contactcreateapp@gmail.com',
  legalEntity: read(process.env.NEXT_PUBLIC_LEGAL_ENTITY) ?? 'Clara Cremaschi',
  legalAddress: read(process.env.NEXT_PUBLIC_LEGAL_ADDRESS),
  governingLaw: read(process.env.NEXT_PUBLIC_GOVERNING_LAW),
  appStoreUrl: read(process.env.NEXT_PUBLIC_APP_STORE_URL),
  playStoreUrl: read(process.env.NEXT_PUBLIC_PLAY_STORE_URL),
  supabaseUrl: read(process.env.NEXT_PUBLIC_SUPABASE_URL)?.replace(/\/+$/, ''),
  supabaseAnonKey: read(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
};

/**
 * Without the final domain, the postal address and the governing law the legal pages are incomplete:
 * they leave those details out, and search engines are asked not to index the site.
 */
export const isDraft = !address || new URL(address).hostname.endsWith('.github.io') || !site.legalAddress || !site.governingLaw;

/** Date shown on the legal pages. Update it whenever their text changes. */
export const LEGAL_UPDATED = '2026-12-18';

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
