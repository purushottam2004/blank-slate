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
npm run test:nextjs-web2
```

(Requires local Supabase + seeds. Does **not** need FastAPI.)

## Where to change code

- **Product behaviour / pages / API routes** → `apps/<app>/` (`web`, `web2`)
- **Shared auth / session / login UI** → `packages/auth` (`@nextjs/auth`) — both apps depend on it
- Prefer extending `@nextjs/auth` over copying helpers into an app

Do not import from `../frontend` or call `../backend` for the default template flows. Shared database/auth lives in Supabase.

## Branches & PRs

Follow monorepo [../CONTRIBUTING.md](../CONTRIBUTING.md) (`feature/*`, `bugs/*`, `chore/*`).
