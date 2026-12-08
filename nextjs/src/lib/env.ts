/**
 * Shared env accessors for the Next.js stack.
 * Public vars are safe in the browser; never expose SUPABASE_SECRET_KEY.
 */

export function getPublicSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!url || !publishableKey) {
    throw new Error(
      'Missing Supabase env. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in nextjs/.env.local (see .env.example).',
    )
  }

  return { url, publishableKey }
}
