# Next.js Setup Guide

pnpm workspace under [`nextjs/`](./) with apps in `apps/` and shared code in `packages/`. Prefer finishing [Supabase](../supabase/SETUP_GUIDE.md) first. You do **not** need `backend/` or `frontend/` for this path.

## Prerequisites

- Node.js ≥ 22.13
- pnpm ^11.17
- Local Supabase running and seeded (see [../supabase/SETUP_GUIDE.md](../supabase/SETUP_GUIDE.md))

## Steps

From [`nextjs/`](./):

```bash
pnpm install

cp .env.example apps/web/.env.local
cp .env.example apps/web2/.env.local
```

### Fill env vars

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | From [`supabase/.env`](../supabase/.env.example) → `SUPABASE_URL` (local default `http://127.0.0.1:54321`) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | From supabase `.env` → `SUPABASE_PUBLISHABLE_KEY` |

Never put `SUPABASE_SECRET_KEY` in a `NEXT_PUBLIC_*` variable. Next loads env from each app directory (`apps/web/.env.local`, `apps/web2/.env.local`).

### Run

```bash
pnpm dev                          # web (:3000) + web2 (:3001) in parallel
pnpm --filter web run dev         # web only
pnpm --filter web2 run dev        # web2 only
```

### Verify: login → Hello

1. Open [http://127.0.0.1:3000](http://127.0.0.1:3000) or [http://127.0.0.1:3001](http://127.0.0.1:3001) (you should land on `/login`).
2. Sign in with a seeded user (`test@example.com` / `password123`).
3. Click **Hello** — expect JSON from **that app’s** `GET /api/v1/hello` (not FastAPI).

Browser flows: [../e2e/README.md](../e2e/README.md) (`npm run test:nextjs` / `test:nextjs-web2`).

### Other scripts

```bash
pnpm lint
pnpm type-check
pnpm test
pnpm build
```

Google OAuth uses `/auth/callback` and Supabase Auth. Enable `[auth.external.google]` in [`../supabase/config.toml`](../supabase/config.toml) and add each app’s callback URL (`http://127.0.0.1:3000/auth/callback`, `http://127.0.0.1:3001/auth/callback`) to redirect URLs when you want it.
