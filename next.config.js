const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

function getSchoolImageRemotePattern() {
  const rawUrl = process.env.NEXT_PUBLIC_SCHOOL_WEBSITE_URL?.trim();
  if (!rawUrl) {
    throw new Error(
      'Missing required environment variable NEXT_PUBLIC_SCHOOL_WEBSITE_URL in frontend/.env (see frontend/.env.example).'
    );
  }

  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error(
      `Invalid NEXT_PUBLIC_SCHOOL_WEBSITE_URL "${rawUrl}" in frontend/.env. Expected a valid http:// or https:// URL.`
    );
  }

  return {
    protocol: parsed.protocol.replace(':', ''),
    hostname: parsed.hostname,
    pathname: '/wp-content/**',
  };
}

/** @type {(phase: string) => import('next').NextConfig} */
module.exports = (phase) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    // Keep dev and production build directories separate so `next build` never
    // wipes `.next-dev` chunks while `next dev` is running.
    distDir: isDev ? '.next-dev' : '.next',
    ...(isDev
      ? {
          onDemandEntries: {
            maxInactiveAge: 60 * 60 * 1000,
            pagesBufferLength: 10,
          },
        }
      : {}),
    poweredByHeader: false,
    images: {
      remotePatterns: [getSchoolImageRemotePattern()],
    },
    async headers() {
      return [
        {
          source: '/:path*',
          headers: [
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          ],
        },
      ];
    },
    webpack: (config, { dev }) => {
      if (dev) {
        // Use in-memory webpack cache in development to prevent stale/corrupted
        // filesystem chunk manifests (404s on layout.css/page.js/layout.js) on Windows edits.
        config.cache = { type: 'memory' };

        // Ensure webpack watcher ignores both .next and .next-dev build artifacts
        const existingIgnored = config.watchOptions?.ignored;
        const extraIgnored = ['**/.next/**', '**/.next-dev/**'];
        if (Array.isArray(existingIgnored)) {
          config.watchOptions = {
            ...config.watchOptions,
            ignored: [...existingIgnored, ...extraIgnored],
          };
        } else if (typeof existingIgnored === 'string') {
          config.watchOptions = {
            ...config.watchOptions,
            ignored: [existingIgnored, ...extraIgnored],
          };
        } else if (existingIgnored instanceof RegExp) {
          const prevSource = existingIgnored.source;
          const prevFlags = existingIgnored.flags;
          config.watchOptions = {
            ...config.watchOptions,
            ignored: new RegExp(`(?:${prevSource})|(?:[\\\\/]\\.next(?:-dev)?(?:[\\\\/]|$))`, prevFlags),
          };
        } else {
          config.watchOptions = {
            ...config.watchOptions,
            ignored: extraIgnored,
          };
        }
      }
      return config;
    },
  };
};
