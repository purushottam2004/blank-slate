import { createClient as createBrowserCookieClient } from '@/lib/supabase/server'
import { createClient as createJwtClient } from '@supabase/supabase-js'
import { extractBearerToken } from '@/lib/auth/bearer'
import { getPublicSupabaseEnv } from '@/lib/env'
import type { User } from '@supabase/supabase-js'

export type RequireUserResult =
  | { user: User; error: null }
  | { user: null; error: Response }

/**
 * Resolve the caller for Route Handlers.
 * Prefers cookie session (same-origin UI); falls back to `Authorization: Bearer`.
 * Mirrors FastAPI `require_supabase_user` for the Bearer path.
 */
export async function requireUser(
  request: Request,
): Promise<RequireUserResult> {
  const authorization = request.headers.get('authorization')
  const bearer = extractBearerToken(authorization)

  if (bearer) {
    const { url, publishableKey } = getPublicSupabaseEnv()
    const supabase = createJwtClient(url, publishableKey)
    const { data, error } = await supabase.auth.getUser(bearer)

    if (error || !data.user) {
      return {
        user: null,
        error: Response.json(
          { detail: 'Invalid or expired token' },
          {
            status: 401,
            headers: { 'WWW-Authenticate': 'Bearer' },
          },
        ),
      }
    }

    return { user: data.user, error: null }
  }

  const supabase = await createBrowserCookieClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    return {
      user: null,
      error: Response.json(
        { detail: 'Missing Authorization token' },
        {
          status: 401,
          headers: { 'WWW-Authenticate': 'Bearer' },
        },
      ),
    }
  }

  return { user, error: null }
}
