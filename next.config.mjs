import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root to this project (parent dir has a stray lockfile).
  outputFileTracingRoot: __dirname,
  images: {
    // Sources in /public/photos are already optimized WebP (≤1920px). Serve
    // WebP only — skip on-the-fly AVIF (slow to encode, negligible gain here).
    formats: ['image/webp'],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [200, 320, 420, 640, 768],
  },
  // Preserve the original Squarespace URLs as permanent redirects so existing
  // links / SEO equity survive the migration to the headless build.
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
