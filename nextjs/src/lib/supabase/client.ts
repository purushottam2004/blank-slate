'use client'

import { createBrowserClient } from '@supabase/ssr'
import { getPublicSupabaseEnv } from '@/lib/env'

/** Browser Supabase client (cookie session via @supabase/ssr). */
export function createClient() {
  const { url, publishableKey } = getPublicSupabaseEnv()
  return createBrowserClient(url, publishableKey)
}
