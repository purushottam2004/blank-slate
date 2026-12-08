import { NextResponse } from 'next/server'

/** Unauthenticated health check — parity with FastAPI `GET /api/v1/health`. */
export async function GET() {
  return new NextResponse(null, { status: 200 })
}
