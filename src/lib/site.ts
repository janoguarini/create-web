/** Public site configuration. Owner-provided values are never guessed: what is missing shows as missing. */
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

/** Values the legal pages cannot go live without. */
export const missingConfig = [
  (!address || new URL(address).hostname.endsWith('.github.io')) && 'final domain',
  !site.legalAddress && 'legal address',
  !site.governingLaw && 'governing law',
].filter((v): v is string => !!v);

export const isDraft = missingConfig.length > 0;

/** Date shown on the legal pages. Update it whenever their text changes. */
export const LEGAL_UPDATED = '2026-12-18';

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
