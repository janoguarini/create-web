# CREATE website

Public site: landing page with store buttons, blog, support, legal pages and account deletion.
Next.js, every page prerendered. No cookies, analytics or database of its own.

```bash
npm install
npm run dev        # http://localhost:3002
npm run typecheck
npm test
npm run build
```

## Publishing

Every push to `main` runs the checks, builds the site and publishes it on GitHub Pages
(`.github/workflows/deploy.yml`). The address comes from the Pages settings, so connecting the final
domain needs no code change:

1. Settings › Pages › Custom domain: enter the domain and save.
2. At the DNS provider, point `www` with a CNAME record to `janoguarini.github.io`.
3. When GitHub has verified it, turn on "Enforce HTTPS".
4. Actions › Deploy › Run workflow, so the site is built for the new address.

## Before launch

1. In Settings › Secrets and variables › Actions › Variables, add `LEGAL_ADDRESS` and
   `GOVERNING_LAW`. Until they and the final domain are set, the legal pages leave those details out
   and search engines are asked not to index the site.
2. Have a lawyer review `/privacy`, `/health-data` and `/terms`.
3. Have a qualified trainer review the articles in `src/content/posts`.
4. Optional variables: `APP_STORE_URL`, `PLAY_STORE_URL`, and `SUPABASE_URL` with
   `SUPABASE_ANON_KEY` (public values) to allow deleting an account from the website.
5. After changing a variable, run the Deploy workflow again.

## Addresses the stores and the app need

| Where | Page |
|---|---|
| App Store Connect: Privacy Policy URL | `/privacy` |
| App Store Connect: Support URL / Marketing URL | `/support` / `/` |
| App Store Connect: license agreement, or a link in the description | `/terms` |
| Google Play Console: Privacy policy | `/privacy` |
| Google Play Console: Data safety, account deletion URL | `/delete-account` |
| Mobile app: `EXPO_PUBLIC_PRIVACY_URL` | `/privacy` |
| Mobile app: `EXPO_PUBLIC_TERMS_URL` | `/terms` |
| Mobile app: `EXPO_PUBLIC_SUPPORT_EMAIL` | the same address as `NEXT_PUBLIC_SUPPORT_EMAIL` |

## Account deletion

With the two Supabase variables set, members who joined with an email and password can delete their
account at `/delete-account`. It signs them in and calls the same `delete-account` Edge Function as
the app. Apple and Google members use the app or write to support, because Apple requires a
confirmation on the device. Someone has to answer those emails.

## Adding an article

Copy a file in `src/content/posts`, change its data and add it to `src/content/posts/index.ts`. The
blog, the sitemap, the structured data and the social image update themselves. Don't change the
`slug` of a published article.

## Emojis

Every emoji is an image in `public/emoji`, so it looks like it does on iPhone on any device. Show them
with `<Emoji e="🎯" />`; the tests fail if one is written directly or its image is missing. The
originals are Apple's, from `img-apple-160` in github.com/iamcal/emoji-data (Apple holds the copyright).

After launch, verify the domain in Google Search Console and submit `/sitemap.xml`.
