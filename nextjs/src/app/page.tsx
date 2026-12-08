import { createClient } from '@/lib/supabase/server'
import { HelloButton } from '@/components/HelloButton'
import { SignOutButton } from '@/components/SignOutButton'
import { redirect } from 'next/navigation'

export const metadata = {
  title: 'Home · Next.js',
}

export default async function HomePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-10 text-left">
      <header className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="m-0 text-3xl font-semibold tracking-tight text-zinc-950">
            Next.js
          </h1>
          <p className="mt-1 text-zinc-600">
            Signed in as <strong>{user.email}</strong>
          </p>
        </div>
        <SignOutButton />
      </header>

      <section className="space-y-3">
        <h2 className="m-0 text-xl font-medium text-zinc-900">API</h2>
        <p className="m-0 text-zinc-600">
          Call the authenticated <code>/api/v1/hello</code> Route Handler in
          this same app.
        </p>
        <HelloButton />
      </section>
    </main>
  )
}
