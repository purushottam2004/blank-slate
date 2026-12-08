import type { NextConfig } from 'next'

/**
 * Cache Components stays off for this template so cookie-auth pages can use
 * the standard Supabase SSR redirect pattern without Suspense scaffolding.
 * Turn `cacheComponents` on when you are ready to adopt that model.
 */
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
