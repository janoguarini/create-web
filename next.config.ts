import type { NextConfig } from 'next';

/** Static site for GitHub Pages. The base path is "/create-web" on github.io and empty on the final domain. */
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true },
  // The site has one root layout per language, so the 404 page brings its own.
  experimental: { globalNotFound: true },
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
