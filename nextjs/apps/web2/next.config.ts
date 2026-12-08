import type { NextConfig } from 'next'

/**
 * Cache Components stays off for this template so cookie-auth pages can use
 * the standard Supabase SSR redirect pattern without Suspense scaffolding.
 */
const nextConfig: NextConfig = {
  transpilePackages: ['@nextjs/auth'],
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
