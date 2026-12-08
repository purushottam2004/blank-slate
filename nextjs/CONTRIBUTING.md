# Contributing to nextjs/

Repo-wide rules: [../CONTRIBUTING.md](../CONTRIBUTING.md). Setup: [SETUP_GUIDE.md](./SETUP_GUIDE.md).

## Before you push

```bash
cd nextjs
pnpm lint
pnpm type-check
pnpm test
```

When you change login / Hello behaviour, also run Playwright:

```bash
cd e2e
npm run test:nextjs
```

(Requires local Supabase + seeds. Does **not** need FastAPI.)

## Where to change code

- **Pages / layouts** → `src/app/`
- **HTTP API** → `src/app/api/` (this *is* the backend for this path)
- **Auth helpers / session** → `src/lib/auth/`, `src/lib/supabase/`, `src/proxy.ts`
- **UI widgets** → `src/components/`

Do not import from `../frontend` or call `../backend` for the default template flows. Shared database/auth lives in Supabase.

## Branches & PRs

Follow monorepo [../CONTRIBUTING.md](../CONTRIBUTING.md) (`feature/*`, `bugs/*`, `chore/*`).
