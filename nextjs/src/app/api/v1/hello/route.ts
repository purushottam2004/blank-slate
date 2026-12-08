import { requireUser } from '@/lib/auth/require-user'

/**
 * Authenticated sample endpoint — parity with FastAPI `GET /api/v1/hello`.
 * Accepts cookie session (browser) or `Authorization: Bearer <jwt>`.
 */
export async function GET(request: Request) {
  const { user, error } = await requireUser(request)
  if (error) return error

  return Response.json({
    message: 'hello',
    authenticated: true,
    user: { id: user.id, email: user.email ?? null },
  })
}
