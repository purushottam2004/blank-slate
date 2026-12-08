'use client'

import { useState } from 'react'

type HelloResponse = {
  message: string
  authenticated: boolean
  user: { id: string; email: string | null }
}

export function HelloButton() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<HelloResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch('/api/v1/hello', {
        method: 'GET',
        credentials: 'same-origin',
      })

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as {
          detail?: string
        } | null
        throw new Error(body?.detail ?? `Request failed (${response.status})`)
      }

      const data = (await response.json()) as HelloResponse
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex max-w-md flex-col gap-3">
      <button
        type="button"
        onClick={() => void handleClick()}
        disabled={loading}
        className="w-fit rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-60"
      >
        {loading ? 'Calling…' : 'Hello'}
      </button>

      {error && <p className="m-0 text-red-600">{error}</p>}

      {result && (
        <pre className="m-0 overflow-auto rounded-lg bg-zinc-100 p-3 text-sm text-zinc-900">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  )
}
