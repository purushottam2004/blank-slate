/**
 * Extract a bearer token from an Authorization header.
 * Accepts `Bearer <token>` or a bare token string.
 */
export function extractBearerToken(
  authorization: string | null | undefined,
): string | null {
  if (!authorization) return null

  const value = authorization.trim()
  if (!value) return null

  const lower = value.toLowerCase()
  if (lower === 'bearer') return null

  if (lower.startsWith('bearer ')) {
    const token = value.slice(7).trim()
    return token || null
  }

  return value
}
