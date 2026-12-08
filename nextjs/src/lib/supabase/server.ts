import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { getPublicSupabaseEnv } from '@/lib/env'

/**
 * Server Component / Route Handler Supabase client.
 * Cookie writes from Server Components can fail after headers are sent;
 * session refresh is handled in `src/proxy.ts`.
 */
export async function createClient() {
  const cookieStore = await cookies()
  const { url, publishableKey } = getPublicSupabaseEnv()

  return createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options)
          }
        } catch {
          // Called from a Server Component — proxy refreshes the session.
        }
      },
    },
  })
}
