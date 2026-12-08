# Next.js Setup Guide

Full-stack App Router app under [`nextjs/`](./). Prefer finishing [Supabase](../supabase/SETUP_GUIDE.md) first. You do **not** need `backend/` or `frontend/` for this path.

## Prerequisites

- Node.js ≥ 22.13
- pnpm ^11.17
- Local Supabase running and seeded (see [../supabase/SETUP_GUIDE.md](../supabase/SETUP_GUIDE.md))

## Steps

From [`nextjs/`](./):

```bash
pnpm install

cp .env.example .env.local
```

### Fill env vars

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | From [`supabase/.env`](../supabase/.env.example) → `SUPABASE_URL` (local default `http://127.0.0.1:54321`) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | From supabase `.env` → `SUPABASE_PUBLISHABLE_KEY` |

Never put `SUPABASE_SECRET_KEY` in a `NEXT_PUBLIC_*` variable.

### Run

```bash
pnpm dev        # http://127.0.0.1:3000
```

### Verify: login → Hello

1. Open [http://127.0.0.1:3000](http://127.0.0.1:3000) (you should land on `/login`).
2. Sign in with a seeded user (`test@example.com` / `password123`).
3. Click **Hello** — expect JSON from **this app’s** `GET /api/v1/hello` (not FastAPI).

Browser flows: [../e2e/README.md](../e2e/README.md) (`npm run test:nextjs`).

### Other scripts

```bash
pnpm lint
pnpm type-check
pnpm test
pnpm build && pnpm start
```

Google OAuth uses `/auth/callback` and Supabase Auth. Enable `[auth.external.google]` in [`../supabase/config.toml`](../supabase/config.toml) and add `http://127.0.0.1:3000/auth/callback` to redirect URLs when you want it.
