import { LoginForm } from '@/components/LoginForm'

export const metadata = {
  title: 'Sign in · Next.js',
}

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-lg flex-col items-center gap-6 px-6 py-16 text-center">
      <div className="w-full max-w-sm text-left">
        <h1 className="m-0 text-4xl font-semibold tracking-tight text-zinc-950">
          Sign in
        </h1>
        <p className="mt-2 text-zinc-600">
          Authentication is required to use this app. This path uses Next.js
          Route Handlers — no separate FastAPI process.
        </p>
      </div>

      <div className="w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <LoginForm />
      </div>
    </main>
  )
}
